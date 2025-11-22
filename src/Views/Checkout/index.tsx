"use client";
import React, { Fragment, useState, useEffect, useRef, useMemo } from "react";
import { Input } from "@/components/Input";
import { useForm } from "react-hook-form";
import {
  expiryDate,
  formatCpf,
  formatCreditCard,
  formatDate,
  formatPhone,
  formatRenach,
  formatZipCode,
} from "@/utils/masks";
import axios from "axios";
import { removeMask, removeSpaces } from "@/utils/removeMask";
import { Dialog, Listbox, Transition } from "@headlessui/react";
import {
  CaretCircleLeft,
  CaretDown,
  CheckCircle,
  CircleNotch,
  ClipboardText,
  ShoppingCart,
  Trash,
  XCircle,
} from "phosphor-react";
import { motion } from "framer-motion";
import { api } from "@/services/api";
import { QRCodeSVG } from "qrcode.react";
import { currencyFormater } from "@/utils/currencyFormater";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { LoadingPayment } from "@/components/LoadingPayment";

import { Checkbox } from "@/components/Checkbox";
import Head from "next/head";
import { useShoppingCart } from "@/hooks/useShoppingCard";

import { Button } from "@/components/Button/Button";
import { MatriculationRoot } from "@/@types/MatriculationTypes";

import { cfcCode } from "@/core/cfcCode";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { PaymentProcessor } from "@/services/PaymentProcessor";
import { ICreateTransactionResponse } from "@/services/payments/CreateTransaction";

import { flags } from "@/utils/flags";
import { getCardFlag } from "@/utils/getCardFlag";
import { IPagarmeError } from "@/@types/IPagarmeError";
import { PagarmeErrors } from "@/components/PagarmeErrors";
import { IFiservError } from "@/@types/IFiservError";
import { FiservErrors } from "@/components/FiservErrors";
import Link from "next/link";
import {
  CreateThreeDsTransaction,
  ICreateThreeDsTransactionResponse,
} from "@/services/payments/CreateThreeDsTransaction";
import { companyId } from "@/core/companyId";
import { AuthenticateThreeDs } from "@/services/payments/AuthenticateThreeDs";
import { IAuthThreeDsResponse } from "@/@types/IAuthThreeDsResponse";
import { convertObjectToBase64 } from "@/utils/convertObjectToBase64";
import { FindThreeDsTranscation } from "@/services/payments/FindThreeDsTranscation";
import { IThreeDsResponse } from "@/@types/IThreeDsResponse";
import { IframeRenderer } from "@/components/IframeRender";
import { CreateFiservPayment } from "@/services/payments/CreateFiservPayment";
import { copyToClipBoard } from "@/utils/copyToClipBoard";
import { getBin } from "@/utils/getBin";
import { unitegpagBaseURL } from "@/core/unitegpagBaseURL";
import { FISERV } from "@/core/FISERV";
import { getCourses } from "@/lib/getCourses";
import { PrismicNextImage } from "@prismicio/next";
import {
  ConfiguracoesDoSiteDocumentData,
  CursosDocumentData,
  CursosDocumentDataCursosItem,
  Simplify,
} from "prismicio-types";
import { AcceptTerms } from "@/components/AcceptTerms";
import { getServices } from "@/lib/getServices";
import qs from "qs";

import { submitThreeDsMethod } from "@/utils/threeDS";
import ThreeDSChallenge from "@/components/ThreeDSChallenge";
import { calculateInstallment } from "@/utils/calculateInstallment";
import { getIp } from "@/services/getIp/getIp";

interface FormData {
  nome: string;
  email: string;
  renach: string;
  cpf: string;
  telefone: string;
  nascimento: string;
  cep: string;
  endereco: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  card_name: string;
  expiry_date: string;
  cvv: string;
  installments: string;
  esitef_cardnumber: string;
  esitef_cardexpirydate: string;
  esitef_cardsecuritycode: string;
  esitef_cardholder: string;
}

interface IValues {
  credit_card: string;
  createTransactionError: string;
  fiservErrors: IFiservError[];
  pagarmeErrors: IPagarmeError;
  threeDsAuthResponse: IAuthThreeDsResponse | null;
  matriculationCode: string;
  threeDsAuthCode: string;
  initThreeDsResponse: any;
  threeDsChallenger: any;
  retryCount: number;
  canProccedToPayment: boolean;
  paymentSuccess: boolean;
  haveThreeDsExpiry: boolean;
  retryError: boolean;
  errorOnThreeDsChallenger: boolean;
  enableCreateThreeDsTransaction: boolean;
  matriculationData: MatriculationRoot;
}

interface IProps {
  courses: Simplify<CursosDocumentData>;
  config: Simplify<ConfiguracoesDoSiteDocumentData>;
}

interface IInstalments {
  name: string;
  value: number;
}

interface IPayWithPix {
  course_code: string;
  installment_type: string;
  authorizer_id: string;
  installments: string;
  client_name: string;
  cpf: string;
  email: string;
  company_id: number;
  additional_data?: {
    matriculation_id: string;
  };
}

export default function Checkout({ config, courses }: IProps) {
  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    clearErrors,
    setError,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const query = useSearchParams();
  // Pegando um parâmetro específico
  const payWith = query?.get("payWith") ?? "fiserv";
  const isFreeCourse = query?.get("isFreeCourse");
  const isService = query?.get("isService");

  const boolAcceptInstallments: Record<number, boolean> = {
    1: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_1x,
    2: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_2x,
    3: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_3x,
    4: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_4x,
    5: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_5x,
    6: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_6x,
    7: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_7x,
    8: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_8x,
    9: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_9x,
    10: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_10x,
    11: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_11x,
    12: !!config.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_12x,
  };

  const boolInstallmentsFee = {
    1: config.parcela_1,
    2: config.parcela_2,
    3: config.parcela_3,
    4: config.parcela_4,
    5: config.parcela_5,
    6: config.parcela_6,
    7: config.parcela_7,
    8: config.parcela_8,
    9: config.parcela_9,
    10: config.parcela_10,
    11: config.parcela_11,
    12: config.parcela_12,
  };

  const allowedInstallments = useMemo<number[]>(() => {
    const list = Array.from({ length: 12 }, (_, i) => i + 1).filter(
      (n) => boolAcceptInstallments[n]
    );
    // fallback seguro pra 1x se nada vier marcado
    return list.length ? list : [1];
  }, [boolAcceptInstallments]);

  const configParcelas = {
    visa_master_cabral: {
      credito_vista: (Number(config.tx_credito_a_vista_vmc) || 0) / 100,
      parcelado_6x: (Number(config.tx_parcelamento_vmc) || 0) / 100,
      parcelado_6x_mais: (Number(config.tx_parcelamento_vmc_plus) || 0) / 100,
    },
    elo: {
      credito_vista: (Number(config.tx_credito_a_vista_elo) || 0) / 100,
      parcelado_6x: (Number(config.tx_parcelamento_elo) || 0) / 100,
      parcelado_6x_mais: (Number(config.tx_parcelamento_elo_plus) || 0) / 100,
    },
    hipercard_amex: {
      credito_vista: (Number(config.tx_credito_a_vista_ha) || 0) / 100,
      parcelado_6x: (Number(config.tx_parcelamento_ha) || 0) / 100,
      parcelado_6x_mais: (Number(config.tx_parcelamento_ha_plus) || 0) / 100,
    },
  };

  const [isLoading, setIsLoading] = useState(false);
  const [isCpfValid, setIsCpfValid] = useState(false);

  const [paymentType, setPaymentType] = useState("credit_card");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const router = useRouter();
  const { cartItems, handleRemoveFromCart, sumTotalCart } = useShoppingCart();
  const [cartTotal, setCartTotal] = useState(0);
  const [isValidMatriculation, setIsValidMatriculation] = useState(false);

  const [values, setValues] = useState<IValues>({
    matriculationData: {} as MatriculationRoot,
    credit_card: "",
    createTransactionError: "",
    fiservErrors: [],
    pagarmeErrors: {} as IPagarmeError,
    threeDsAuthResponse: null,
    initThreeDsResponse: null,
    matriculationCode: "",
    threeDsAuthCode: "",
    paymentSuccess: false,
    retryCount: 0,
    threeDsChallenger: null,
    canProccedToPayment: false,
    retryError: false,
    haveThreeDsExpiry: false,
    errorOnThreeDsChallenger: false,
    enableCreateThreeDsTransaction: false,
  });

  function updateValues({ name, value }: { name: string; value: any }) {
    setValues((prevInputValues) => {
      return {
        ...prevInputValues,
        [name]: value,
      };
    });
  }

  const [qrCodeResponse, setQrCodeResponse] = useState(
    {} as ICreateTransactionResponse
  );

  const [installments, setInstallments] = useState([] as IInstalments[]);
  const [installment, setInstallment] = useState(installments[0]);

  const { data: threeDsRefetchResponse } = useQuery({
    queryFn: () => getTransaction(qrCodeResponse.id),
    refetchInterval: 1000 * 30, //30 segundos
    enabled: !!qrCodeResponse.id,
  });

  const { data: coursesOnCart, isLoading: isLoadingCourses } = useQuery({
    queryKey: [cartItems],
    queryFn: () => getCourse(),
    refetchOnWindowFocus: false,
    enabled: !!cartItems.length,
  });

  const { data: threeDsTransaction } = useQuery({
    queryKey: ["threeDs_transaction", values.credit_card],
    queryFn: createThreeDsTransaction,
    enabled: values.enableCreateThreeDsTransaction,
    refetchOnWindowFocus: false,
  });

  const { data: transactionRefetchResponse } = useQuery({
    queryKey: ["threeDs_transaction_refetch", values.threeDsChallenger],
    queryFn: () => findThreeDsTransactionResult(),
    refetchInterval: 1000 * 10,
    enabled: !!values.threeDsAuthResponse?.threeDs?.three_ds_server?.trans_id,
  });

  const fieldsOfMatriculation = useMemo(
    () => ({
      nome: getValues("nome"),
      email: getValues("email"),
      cpf: getValues("cpf"),
      telefone: getValues("telefone"),
      nascimento: getValues("nascimento")
        ? convertDateToUnicfc(getValues("nascimento"))
        : "",
      cep: getValues("cep"),
      endereco: getValues("endereco"),
      numero: getValues("numero"),
      bairro: getValues("bairro"),
      cidade: getValues("cidade"),
    }),
    [watch()]
  );

  // Função que verifica se todos os campos estão preenchidos
  const allFieldsFilled = Object.values(fieldsOfMatriculation).every(
    (value) => value !== undefined && value !== null && value !== ""
  );

  const { data: matriculationData } = useQuery({
    queryKey: ["matriculation_response", values.threeDsChallenger],
    queryFn: () => createPreMatriculation(),
    retry: 3,
    enabled: allFieldsFilled && !isFreeCourse,
  });

  const { isLoading: isLoadingPayment } = useQuery({
    queryKey: ["process_payment", values.canProccedToPayment],
    queryFn: createTransaction,
    enabled: !!values.canProccedToPayment,
    refetchOnWindowFocus: false,
  });

  const { data: userIp } = useQuery({
    queryKey: ["user_ip"],
    queryFn: getIp,
    refetchOnWindowFocus: false,
  });

  function isInvalidDate(date_str: string) {
    //date format is xx/xx/xxxx
    const firstTwoDigits = Number(date_str.slice(0, 2));
    const secondTwoDigits = Number(date_str.slice(3, 5));

    //the days its between 1 to 31
    if (Number(firstTwoDigits) > 31) {
      return true;
    }

    //the months its between 1 to 12
    if (secondTwoDigits > 12) {
      return true;
    }

    return false;
  }

  function convertDateToUnicfc(date: string) {
    const splitDate = date.split("/");
    const dd = splitDate[0];
    const mm = splitDate[1];
    const yy = splitDate[2];
    return `${yy}-${mm}-${dd}`;
  }

  async function createThreeDsTransaction() {
    if (removeMask(values.credit_card).length < 16) return;
    try {
      const data: ICreateThreeDsTransactionResponse =
        await CreateThreeDsTransaction({
          card_number: removeMask(values.credit_card),
          brand_id: flags[getCardFlag(removeMask(values.credit_card))],
          company_id: companyId,
        });

      updateValues({ name: "errorOnThreeDsChallenger", value: false });

      if ("error" in data) {
        updateValues({
          name: "createTransactionError",
          value: JSON.parse(data.error as any).description,
        });
      }

      updateValues({
        name: "threeDsAuthCode",
        value: data.threeDs.three_ds_server.status,
      });

      const threeDsMethodBase64 = convertObjectToBase64({
        threeDSServerTransID: data.threeDs.three_ds_server.trans_id,
        threeDSMethodNotificationURL: "",
      });

      //Iniciar método do 3DS para o emissor coletar informações do ambiente do navegador (user agent, resolução, etc.).
      submitThreeDsMethod(
        data.threeDs.three_ds_method_url,
        threeDsMethodBase64
      );

      if (data.threeDs.three_ds_server.status === "AUY") {
        updateValues({ name: "canProccedToPayment", value: true });
      }

      if (data.status !== 201) {
        updateValues({
          name: "createTransactionError",
          value: "Não foi possível autenticar o cartão do requerente",
        });
      }

      return data;
    } catch (error: any) {}
  }

  async function findThreeDsTransactionResult() {
    try {
      const data: IThreeDsResponse = await FindThreeDsTranscation({
        company_id: companyId,
        trans_id:
          values.threeDsAuthResponse?.threeDs?.three_ds_server?.trans_id + "",
      });

      updateValues({
        name: "threeDsAuthCode",
        value: data.three_ds_server.status,
      });

      if (data.three_ds_server.status === "AUY") {
        updateValues({ name: "canProccedToPayment", value: true });
      }

      if (data.three_ds_server.status === "ERM") {
        updateValues({ name: "errorOnThreeDsChallenger", value: true });
      }

      if (
        data.three_ds_server.status === "AUN" ||
        data.three_ds_server.status === "AUA"
      ) {
        updateValues({ name: "errorOnThreeDsChallenger", value: true });
        updateValues({ name: "threeDsChallenger", value: null });
        updateValues({ name: "credit_card", value: "" });

        setValue("cvv", "");
        setValue("expiry_date", "");
      }

      return data;
    } catch (err) {}
  }

  async function getTransaction(order_id: number) {
    if (!coursesOnCart) return;
    try {
      const { data } = await api.get<ICreateTransactionResponse>(
        "/api/find-order",
        {
          params: {
            order_id,
          },
        }
      );

      if (data.status === "CON") {
        router.push(
          `/obrigado?order=${order_id}&payment=${data.meansPayment}&course=${coursesOnCart?.nome}&amount=${coursesOnCart?.price}`
        );
      }
      return data;
    } catch (err) {}
  }

  async function getCourse() {
    try {
      if (!isService) {
        if (cartItems[0].code === "curso-de-teste") {
          return {
            codigo: cartItems[0].code,
            nome: "Curso de teste",
            price: 0.1,
          } as Simplify<CursosDocumentDataCursosItem> | undefined;
        }
        const prismicCourses = await getCourses();
        const courseOnCart = prismicCourses.cursos.find(
          (course) => course.codigo === cartItems[0].code
        );

        return courseOnCart;
      } else {
        const services = await getServices();
        const courseOnCart = services.servicos.find(
          (service) => service.codigo === cartItems[0].code
        );

        return courseOnCart;
      }
    } catch (err: any) {}
  }

  async function getAddress(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.value.length < 9) {
      setError("cep", { message: "Insira um CEP válido" });
    } else {
      clearErrors("cep");
    }

    try {
      if (e.target.value.length === 9) {
        const { data } = await axios.get(
          `https://viacep.com.br/ws/${removeMask(e.target.value)}/json/`
        );
        setValue("endereco", data.logradouro);
        setValue("complemento", data.complemento);
        setValue("bairro", data.bairro);
        setValue("cidade", data.localidade);
        setValue("uf", data.uf);
        setIsCpfValid(true);
      }
    } catch (error: any) {}
  }

  async function createPreMatriculation(): Promise<MatriculationRoot> {
    try {
      const { data } = await api.post("/api/pre-matriculation", {
        codigoCFC: cfcCode,
        codigoCurso: coursesOnCart?.codigo,
        nome: getValues("nome"),
        email: getValues("email"),
        cpf: getValues("cpf"),
        telefone: getValues("telefone"),
        nascimento: convertDateToUnicfc(getValues("nascimento")),
        cep: getValues("cep"),
        endereco: getValues("endereco"),
        numero: getValues("numero"),
        complemento: getValues("complemento"),
        bairro: getValues("bairro"),
        cidade: getValues("cidade"),
      });

      return data;
    } catch (err: any) {
      return err.response.data;
    }
  }

  async function createTransaction() {
    try {
      if (!coursesOnCart?.codigo) {
        return Swal.fire({
          title: `Não foi possível encontrar o curso`,
          text: "Tente recarregar a página e tente novamente. Ou entre em contato com o administrador do site",
          icon: "error",
          confirmButtonColor: "#87CEFA",
          confirmButtonText: "Ok",
          cancelButtonText: "Cancelar",
          showCancelButton: false,
        });
      }

      if (!values.paymentSuccess) {
        setIsLoading(true);

        let installmentType = "3"; // 3 = parcelamento com juros da administradora do cartão 4 = parcelamento realizado pela loja e sem juros
        if (
          boolInstallmentsFee[
            installment.value as keyof typeof boolInstallmentsFee
          ]
        ) {
          installmentType = "4"; //parcelamento realizado pela loja e sem juros
        }

        const transaction = await CreateFiservPayment({
          course_code: coursesOnCart?.codigo,
          installment_type: installmentType,
          authorizer_id: flags[getCardFlag(removeMask(values.credit_card))],
          installments: installment.value + "",
          card_expiry_date:
            getValues("expiry_date").split("/")[0] +
            getValues("expiry_date").split("/")[1],
          card_security_code: getValues("cvv"),
          card_number: removeSpaces(values.credit_card),
          card_name: getValues("card_name"),
          mobile: removeMask(getValues("telefone")),
          phone: removeMask(getValues("telefone")),
          street: getValues("endereco"),
          zipcode: getValues("cep"),
          number: getValues("numero"),
          neighborhood: getValues("bairro"),
          city: getValues("cidade"),
          state: getValues("uf"),
          client_name: getValues("nome"),
          cpf: getValues("cpf"),
          email: getValues("email"),
          company_id: companyId,
          external_authentication: {
            eci: transactionRefetchResponse?.eci ?? "",
            cavv: transactionRefetchResponse?.authentication.value ?? "",
            // xid: transactionRefetchResponse?.three_ds_server.trans_id ?? "",
            // xid:
            //   values.threeDsAuthResponse?.threeDs?.three_ds_server?.trans_id ??
            //   "",
          },
          additional_data: {
            matriculation_id: matriculationData?.matricula.id.toString(),
          },
        });

        if ("error" in transaction) {
          updateValues({
            name: "createTransactionError",
            value: transaction.error,
          });
          updateValues({ name: "threeDsChallenger", value: null });
        }

        if ("message" in transaction) {
          updateValues({
            name: "createTransactionError",
            value: transaction.message,
          });
          updateValues({ name: "threeDsChallenger", value: null });
        }

        updateValues({ name: "paymentSuccess", value: true });
        if (transaction) {
          if (
            transaction.data.status === "CON" ||
            transaction.data.status === "NOV"
          ) {
            router.push(
              `/obrigado?order=${transaction.data.id}&payment=${transaction.data.meansPayment}&course=${coursesOnCart?.nome}&amount=${coursesOnCart?.price}`
            );
          }

          if (transaction.data.status === "NEG") {
            updateValues({
              name: "createTransactionError",
              value: "Pagamento negado",
            });
          }
        }
      }
    } catch (err) {
      //Resetar número do cartão
      updateValues({ name: "credit_card", value: "" });
    } finally {
      setIsLoading(false);
    }
  }

  async function onSubmit(formData: FormData) {
    if (!coursesOnCart) return;
    setIsLoading(true);
    try {
      if (
        (!matriculationData?.code && !isFreeCourse) ||
        (matriculationData?.code !== "200" && !isFreeCourse)
      ) {
        //caso o número de tentativas seja maior que 2, não tentamos novamente
        if (values.retryCount > 2) {
          updateValues({ name: "retryError", value: true });
          //atualizar o count de tentativas
          updateValues({ name: "retryCount", value: values.retryCount + 1 });
        }

        Swal.fire({
          title: `Não foi possível concluir a matrícula no Detran. Você não pode se matricular nesse curso`,
          text: matriculationData?.message,
          icon: "error",
          confirmButtonColor: "#87CEFA",
          confirmButtonText: "Ok",
          cancelButtonText: "Cancelar",
          showCancelButton: false,
        });
        return;
      }

      const paymentProcessor = new PaymentProcessor(payWith as "fiserv");

      if (paymentType === "credit_card" && payWith === "fiserv") {
        //Fazer autenticação no 3DS
        updateValues({ name: "errorOnThreeDsChallenger", value: false });

        if (!threeDsTransaction?.threeDs.three_ds_server.trans_id) {
          updateValues({ name: "errorOnThreeDsChallenger", value: true });
          updateValues({
            name: "createTransactionError",
            value: "",
          });
          return;
        }

        const cartAmount = coursesOnCart?.price || 0;

        const installmentValue = calculateInstallment({
          amount: cartAmount,
          card_number: removeMask(values.credit_card),
          installments: installment.value,
          taxConfig: configParcelas,
          taxa_antecipacao: (Number(config.taxa_de_antecipacao) || 0) / 100,
          boolInstallments: boolInstallmentsFee,
        });

        let ip = userIp?.ip;
        if (!ip) {
          const userIp = await getIp();
          ip = userIp?.ip;
        }

        const authenticatedTransaction: IAuthThreeDsResponse =
          await AuthenticateThreeDs({
            company_id: companyId,
            notification_url: `https://www.stassessoriaemtransporte.com.br/verificacao-concluida`,
            trans_id: threeDsTransaction?.threeDs.three_ds_server.trans_id,
            acquirer: {
              bin: getBin[getCardFlag(removeMask(values.credit_card))],
              merchant_id: FISERV.merchant_id,
            },
            browser: {
              color_depth: screen.colorDepth.toString(),
              screen_height: screen.height.toString(),
              screen_width: screen.width.toString(),
              user_agent: navigator.userAgent,
              ip: ip || "",
            },
            cardholder: {
              acct: {
                number: removeMask(values.credit_card),
              },
              card_expiry_date:
                formData.expiry_date.slice(3, 5) +
                formData.expiry_date.slice(0, 2),
              mobile_phone: {
                cc: "55",
                subscriber: removeMask(formData.telefone),
              },
              name: formData.card_name,
            },
            merchant: {
              mcc: FISERV.mcc,
            },
            purchase: {
              amount: installmentValue.formattedFinalValue,
            },
            three_ds_comp_ind: "Y",
            three_ds_requestor: {
              authentication_ind: "01",
              url: "https://www.stassessoriaemtransporte.com.br",
            },
          });

        if ("error" in authenticatedTransaction) {
          updateValues({
            name: "createTransactionError",
            value: authenticatedTransaction.error,
          });
          updateValues({ name: "threeDsChallenger", value: null });
          return;
        }

        updateValues({
          name: "threeDsAuthResponse",
          value: authenticatedTransaction,
        });

        updateValues({
          name: "threeDsAuthCode",
          value: authenticatedTransaction.threeDs.three_ds_server.status,
        });

        if ("error" in authenticatedTransaction) {
          updateValues({
            name: "createTransactionError",
            value: authenticatedTransaction.error,
          });
        }

        if (authenticatedTransaction.threeDs.three_ds_server.status === "AUY") {
          updateValues({ name: "canProccedToPayment", value: true });
        }

        if (authenticatedTransaction.threeDs.three_ds_server.status === "EXP") {
          updateValues({ name: "haveThreeDsExpiry", value: true });
        }
      }

      if (paymentType === "pix") {
        let payload: IPayWithPix = {
          course_code: coursesOnCart?.codigo || "",
          installment_type: "4",
          authorizer_id: "440",
          installments: "1",
          client_name: formData.nome,
          cpf: formData.cpf,
          email: formData.email,
          company_id: companyId,
        };

        if (matriculationData?.matricula) {
          payload = {
            ...payload,
            additional_data: {
              matriculation_id: matriculationData?.matricula.id.toString(),
            },
          };
        }

        const fiservResponse = await paymentProcessor.payWithPix(payload);

        if ("error" in fiservResponse) {
          updateValues({
            name: "createTransactionError",
            value: `Erro ao pagar com Pix. Código do erro: ${fiservResponse.error}`,
          });

          return;
        }

        //Reseta o campo de erro
        updateValues({
          name: "createTransactionError",
          value: ``,
        });

        const dataPix = fiservResponse?.data;
        if (dataPix) {
          setQrCodeResponse(dataPix);
        }
      }
    } catch (err: any) {
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (coursesOnCart?.codigo) {
      setCartTotal(sumTotalCart([coursesOnCart]));
    }
  }, [coursesOnCart]);

  useEffect(() => {
    if (!values.credit_card || removeMask(values.credit_card).length < 6)
      return;

    const cardNumber = removeMask(values.credit_card);
    const taxaAntecipacao = (Number(config.taxa_de_antecipacao) || 0) / 100;

    const options: IInstalments[] = [];

    for (const i of allowedInstallments) {
      const isSemJuros =
        boolInstallmentsFee[i as keyof typeof boolInstallmentsFee];

      if (isSemJuros) {
        const valorParcela = cartTotal / i;
        options.push({
          name: `${i}x ${currencyFormater(valorParcela)} sem juros`,
          value: i,
        });
      } else {
        const result = calculateInstallment({
          amount: cartTotal,
          card_number: cardNumber,
          installments: i,
          taxConfig: configParcelas,
          taxa_antecipacao: taxaAntecipacao,
          boolInstallments: boolInstallmentsFee,
        });

        const valorParcela = result.finalValue / i;

        options.push({
          name: `${i}x ${currencyFormater(valorParcela)}* (${currencyFormater(result.finalValue)})`,
          value: i,
        });
      }
    }

    // atualiza a lista
    setInstallments(options);

    // mantém a seleção atual se ainda existir; senão, cai para a 1ª válida
    setInstallment(
      (prev) => options.find((o) => o.value === prev?.value) ?? options[0]
    );
  }, [
    cartTotal,
    values.credit_card,
    config,
    allowedInstallments, // <— novo
    boolInstallmentsFee, // <— garante recomputo se mudar "sem juros"
  ]);

  useEffect(() => {
    if (
      removeMask(values.credit_card)?.length === 16 &&
      paymentType === "credit_card"
    ) {
      updateValues({ name: "enableCreateThreeDsTransaction", value: true });
    }
  }, [values.credit_card, paymentType]);

  const disabledPaymentByMatriculationCode = matriculationData?.code === "400";

  if (!coursesOnCart?.codigo && !isLoadingCourses) {
    return (
      <>
        <Head>
          <title>ST Assessoria em Transporte</title>
          <meta
            name="description"
            content="No ST Assessoria em Transporte você possui alto grau de qualidade para fazer sua habilitação."
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.png" />
        </Head>
        <main className="min-h-screen bg-spotlight flex flex-col justify-center w-full">
          <section className="container h-[400px] flex max-w-2xl rounded-md flex-col items-center justify-center gap-4 bg-white shadow-sm p-3">
            <div className="flex items-center gap-2">
              <ShoppingCart size={25} weight="light" />
              <h1 className="text-2xl font-semibold">Carrinho vazio</h1>
            </div>
            <p>Adicione um curso no carrinho para finalizar sua compra</p>
            <div className="mx-auto max-w-sm">
              <Button
                text="Voltar ao site"
                variant="secondary"
                href="/#cursos"
              />
            </div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <section className="">
        {isLoadingCourses ? (
          <div className="flex items-center justify-center min-h-screen bg-slate-200">
            <CircleNotch className="animate-spin" />
          </div>
        ) : (
          <main className="grid md:grid-cols-2 gap-5 py-10 bg-white rounded-md p-4 container max-w-7xl">
            <section className="md:p-4 divide-y divide-gray-300 md:order-last md:border-l border-l-0 border-b md:border-b-0 border-gray-300">
              <div className="mb-5 md:hidden block">
                <Link href="/">
                  <PrismicNextImage field={config.logo} />
                </Link>
                <button
                  className="flex mt-4 gap-1 items-center text-[#1b1b1b] font-semibold text-lg mb-4"
                  type="button"
                  onClick={() => router.back()}
                >
                  <CaretCircleLeft color="#1b1b1b" size={32} weight="fill" />
                  Voltar para o site
                </button>
              </div>
              <div key={coursesOnCart?.codigo} className="flex gap-2 py-4">
                <PrismicNextImage
                  className="max-w-[100px] rounded-lg"
                  field={coursesOnCart?.imagem}
                />

                <div>
                  <p className="text-sm">{coursesOnCart?.nome}</p>
                  <div className="flex items-center mt-2 gap-2">
                    {courses.preco_comparativo && (
                      <small className="line-through">
                        {currencyFormater((coursesOnCart?.price || 300) * 1.7)}
                      </small>
                    )}
                    <strong className="block">
                      {currencyFormater(coursesOnCart?.price || 300)}
                    </strong>
                  </div>
                  <button
                    onClick={() =>
                      handleRemoveFromCart(coursesOnCart?.codigo || "")
                    }
                    className="flex items-center justify-center mt-2 w-5 h-5 rounded-full text-white bg-secondary"
                  >
                    <Trash size={15} weight="light" />
                  </button>
                </div>
              </div>

              <div className="py-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-gray-500">Subtotal</p>

                  <p className="text-sm text-gray-600">
                    {currencyFormater(cartTotal)}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-gray-500">Total</p>
                  <p className="text-sm text-gray-600 font-semibold">
                    {currencyFormater(cartTotal)}
                  </p>
                </div>
              </div>

              {values.threeDsAuthResponse?.threeDs.acs.url &&
                !values.canProccedToPayment && (
                  <ThreeDSChallenge
                    acsUrl={values.threeDsAuthResponse?.threeDs.acs.url}
                    creqPayload={convertObjectToBase64({
                      acsTransID:
                        values.threeDsAuthResponse.threeDs.acs.trans_id,
                      threeDSServerTransID:
                        values.threeDsAuthResponse.threeDs.three_ds_server
                          .trans_id,
                      challengeWindowSize: "05",
                      messageType: "CReq",
                      messageVersion:
                        values.threeDsAuthResponse.threeDs.message_version,
                    })}
                  />
                )}
            </section>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="md:p-4 md:order-first order-last"
            >
              <div className="mb-5 md:block hidden">
                <Image
                  src="/logo-dark.png"
                  width={150}
                  height={41}
                  alt="Logo da empresa ST Assessoria em Transporte"
                />
                <button
                  className="flex mt-4 gap-1 items-center text-[#1b1b1b] font-semibold text-lg mb-4"
                  type="button"
                  onClick={() => router.back()}
                >
                  <CaretCircleLeft color="#1b1b1b" size={32} weight="fill" />
                  Voltar para o site
                </button>
              </div>

              <strong className="text-slate-800">Informações Pessoais</strong>

              <div className="mt-5">
                <Input {...register("email")} label="E-mail*" required />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <Input {...register("nome")} label="Nome completo*" required />
                <Input
                  {...register("telefone", {
                    minLength: 15,
                    onChange: (e) =>
                      setValue("telefone", formatPhone(e.target.value)),
                  })}
                  label="Celular*"
                  error={errors.telefone ? "Insira um telefone válido" : ""}
                  required
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <Input
                  {...register("nascimento", {
                    minLength: 10,
                    onChange: (e) => {
                      setValue("nascimento", formatDate(e.target.value));
                      if (isInvalidDate(e.target.value)) {
                        setError("nascimento", {
                          message: "Insira uma data válida",
                        });
                      } else {
                        clearErrors("nascimento");
                      }
                    },
                  })}
                  label="Data de nascimento*"
                  error={errors.nascimento ? "Insira uma data válida" : ""}
                  required
                />

                <Input
                  {...register("cpf", {
                    minLength: 14,
                    onChange: (e) => {
                      setValue("cpf", formatCpf(e.target.value));
                      if (e.target.length === 14) {
                      }
                    },
                  })}
                  label="CPF*"
                  error={errors.cpf ? "Insira um CPF válido" : ""}
                  required
                />
              </div>

              <div className="mt-7">
                <strong className="text-slate-800">
                  Informações de endereço
                </strong>

                <div className="mt-5">
                  <Input
                    maxLength={9}
                    {...register("cep", {
                      minLength: 9,
                      onChange: (e) => {
                        setValue("cep", formatZipCode(e.target.value));
                        getAddress(e);
                      },
                    })}
                    label="CEP*"
                    error={errors.cep ? "Insira um CEP válido" : ""}
                    required
                  />
                </div>

                {isCpfValid && (
                  <>
                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <Input
                        maxLength={9}
                        {...register("endereco")}
                        label="Endereço*"
                        required
                      />
                      <Input
                        maxLength={9}
                        {...register("numero")}
                        label="Número*"
                        required
                      />
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <Input
                        maxLength={9}
                        {...register("complemento")}
                        label="Complemento"
                      />
                      <Input
                        maxLength={9}
                        {...register("cidade")}
                        label="Cidade*"
                        required
                      />
                    </div>
                  </>
                )}
              </div>

              {!disabledPaymentByMatriculationCode ? (
                <motion.div layout className="mt-7">
                  <strong className="text-slate-800">
                    Método de Pagamento
                  </strong>

                  {qrCodeResponse.qrCode ? (
                    <div className="flex flex-col gap-5 w-full bg-green-50 mt-3 p-2 rounded-md">
                      <strong>
                        Escaneie o código QR abaixo para realizar o pagamento.
                      </strong>
                      <QRCodeSVG
                        value={qrCodeResponse.qrCode}
                        className="mx-auto"
                      />

                      <div className="flex flex-col gap-3 items-center">
                        <small>Ou copie e cole o código abaixo</small>
                        <button
                          type="button"
                          className="text-sm max-w-[300px] md:max-w-full rounded-md p-2 flex flex-col items-center gap-1"
                          onClick={() => {
                            copyToClipBoard(qrCodeResponse.qrCode);
                          }}
                        >
                          <ClipboardText size={20} />
                          <small className="max-w-full block mx-auto break-words">
                            {qrCodeResponse.qrCode}
                          </small>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 flex flex-col border border-gray-300 rounded-lg divide-y-2 divide-gray-300">
                      <div className="px-3 py-5 flex items-center gap-2">
                        <input
                          className="accent-secondary"
                          id="method_credit_card"
                          type="radio"
                          name="payment_type"
                          onChange={() => setPaymentType("credit_card")}
                          defaultChecked={
                            paymentType === "credit_card" ? true : false
                          }
                        />
                        <label
                          htmlFor="method_credit_card"
                          className="text-sm font-semibold"
                        >
                          Pagar com cartão de crédito
                        </label>
                      </div>

                      {paymentType === "credit_card" && (
                        <div className="p-5 flex flex-col gap-3">
                          <div className="relative">
                            <input
                              className="esitef-cardnumber"
                              value={removeMask(values.credit_card)}
                              hidden
                            />
                            <Input
                              maxLength={19}
                              onChange={(e) => {
                                updateValues({
                                  name: "credit_card",
                                  value: formatCreditCard(e.target.value),
                                });
                              }}
                              value={values.credit_card}
                              label="Número do cartão*"
                              required
                            />
                          </div>

                          <input
                            className="esitef-cardexpirymonth"
                            value={getValues("expiry_date")?.slice(0, 2)}
                            hidden
                          />
                          <input
                            className="esitef-cardexpiryyear"
                            value={getValues("expiry_date")?.slice(3, 5)}
                            hidden
                          />
                          <Input
                            {...register("card_name")}
                            className="uppercase esitef-cardholder"
                            label="Nome impresso no cartão*"
                            required
                          />

                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              {...register("expiry_date", {
                                minLength: 5,
                                onChange(e) {
                                  setValue(
                                    "expiry_date",
                                    expiryDate(e.target.value)
                                  );
                                },
                              })}
                              maxLength={5}
                              error={
                                errors.expiry_date
                                  ? "Insira uma data válida"
                                  : ""
                              }
                              label="MM/AA*"
                              required
                              className="esitef-cardexpirydate"
                            />
                            <Input
                              maxLength={3}
                              {...register("cvv")}
                              label="CVV*"
                              required
                              className="esitef-cardsecuritycode"
                            />
                          </div>
                          <Listbox
                            value={installment}
                            onChange={setInstallment}
                          >
                            <div className="relative mt-1">
                              <Listbox.Button className="relative w-full cursor-default rounded-lg bg-white py-2 pl-3 pr-10 text-left h-[47.6px] border border-gray-300 focus:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-orange-300 sm:text-sm">
                                <span className="block truncate">
                                  {installment?.name}
                                </span>
                                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                                  <CaretDown size={20} weight="light" />
                                </span>
                              </Listbox.Button>
                              <Transition
                                as={Fragment}
                                leave="transition ease-in duration-100"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                              >
                                <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                                  {installments.map(
                                    (installment, personIdx) => (
                                      <Listbox.Option
                                        key={personIdx}
                                        className={({ active }) =>
                                          `relative cursor-default select-none py-2 pl-10 pr-4 ${
                                            active
                                              ? "bg-amber-100 text-amber-900"
                                              : "text-gray-900"
                                          }`
                                        }
                                        value={installment}
                                      >
                                        {({ selected }) => (
                                          <>
                                            <span
                                              className={`block truncate ${
                                                selected
                                                  ? "font-medium"
                                                  : "font-normal"
                                              }`}
                                            >
                                              {installment.name}
                                            </span>
                                            {selected ? (
                                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-amber-600"></span>
                                            ) : null}
                                          </>
                                        )}
                                      </Listbox.Option>
                                    )
                                  )}
                                </Listbox.Options>
                              </Transition>
                            </div>
                          </Listbox>

                          {/* Caso tenha erros na request do pagarme, mostramos elas aqui */}
                          <PagarmeErrors errors={values.pagarmeErrors} />
                          <FiservErrors errors={values.fiservErrors} />

                          {Boolean(values.createTransactionError) && (
                            <p className="bg-red-600 text-sm text-white p-1 rounded-md">
                              Não foi possível prosseguir com o pagamento.
                              Motivo: {values.createTransactionError} <br />
                              Recarregue a página e tente novamente com outro
                              cartão
                            </p>
                          )}

                          {Boolean(values.retryError) && (
                            <p className="bg-red-600 text-sm text-white p-1 rounded-md">
                              Muitas tentativas de pagamento foram feitas. Tente
                              recarregar a página
                            </p>
                          )}

                          {Boolean(values.haveThreeDsExpiry) && (
                            <p className="bg-red-600 text-sm text-white p-1 rounded-md">
                              A sua solicitação expirou. Recarregue a página e
                              tente novamente
                            </p>
                          )}

                          {values.matriculationCode === "200" &&
                            !isFreeCourse && (
                              <div
                                data-valid={isValidMatriculation}
                                className="bg-green-600 text-white p-3 rounded-md text-sm flex items-center gap-2 mb-4"
                              >
                                <CheckCircle size={32} />A sua matrícula já foi
                                autorizada pelo Detran. Basta concluir o
                                pagamento
                              </div>
                            )}

                          {values.threeDsAuthCode === "AUC" && (
                            <p className="text-white bg-yellow-600 rounded-md text-sm p-3">
                              Confirme sua compra no aplicativo do seu banco
                            </p>
                          )}

                          {values.threeDsAuthCode === "AUR" && (
                            <p className="text-white bg-yellow-600 rounded-md text-sm p-3">
                              Compra rejeitada pelo emissor do cartão. Tente
                              novamente com outro cartão ou entre em contato com
                              o suporte
                            </p>
                          )}

                          {values.errorOnThreeDsChallenger && (
                            <p className="text-white bg-red-600 rounded-md text-sm p-3">
                              Não foi possível verificar o seu cartão. Tente
                              novamente preenchendo o cartão novamente ou tente
                              outro cartão
                            </p>
                          )}
                          {isFreeCourse ? (
                            <AcceptTerms
                              courseName={coursesOnCart?.nome || ""}
                              onChange={() =>
                                setAcceptTerms((currState) => !currState)
                              }
                              checked={acceptTerms}
                            />
                          ) : (
                            <Checkbox
                              courseName={coursesOnCart?.nome || ""}
                              onChange={() =>
                                setAcceptTerms((currState) => !currState)
                              }
                              checked={acceptTerms}
                            />
                          )}
                          {matriculationData?.code === "200" &&
                            !isFreeCourse && (
                              <div
                                data-valid={isValidMatriculation}
                                className="bg-green-600 text-white p-3 rounded-md text-sm flex items-center gap-2 mb-4"
                              >
                                <CheckCircle size={32} />A sua matrícula já foi
                                autorizada pelo Detran. Basta concluir o
                                pagamento
                              </div>
                            )}
                          {/* Mensagem de finalização a pedido do Musicflix */}
                          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md mb-4">
                            <p className="font-bold text-center text-red-600">
                              ⚠ Ao realizar a compra deve comparecer ao CFC para realizar a foto do DETRAN e ativar o curso.
                            </p>
                          </div>

                          <button
                            type="submit"
                            className="uppercase bg-primary text-xl p-3 rounded-lg text-white font-bold"
                            disabled={Boolean(threeDsRefetchResponse?.id)}
                          >
                            {threeDsRefetchResponse?.id
                              ? "Aguarde..."
                              : "Finalizar compra"}
                          </button>
                        </div>
                      )}

                      <div className="px-3 py-5 flex items-center gap-2">
                        <input
                          className="accent-secondary"
                          id="pix"
                          type="radio"
                          name="payment_type"
                          onChange={() => setPaymentType("pix")}
                        />
                        <label htmlFor="pix" className="text-sm font-semibold">
                          Pagar com Pix
                        </label>
                      </div>

                      {paymentType === "pix" && (
                        <div className="p-5 flex flex-col gap-3">
                          <p className="text-sm">
                            Clique em "Finalizar Compra" para gerar o PIX.
                          </p>

                          {isFreeCourse ? (
                            <AcceptTerms
                              courseName={coursesOnCart?.nome || ""}
                              onChange={() =>
                                setAcceptTerms((currState) => !currState)
                              }
                              checked={acceptTerms}
                            />
                          ) : (
                            <Checkbox
                              courseName={coursesOnCart?.nome || ""}
                              onChange={() =>
                                setAcceptTerms((currState) => !currState)
                              }
                              checked={acceptTerms}
                            />
                          )}
                          <p className="text-sm">
                            Valor à vista <b>{currencyFormater(cartTotal)}</b>;
                          </p>

                          {Boolean(values.createTransactionError) && (
                            <p className="bg-red-600 text-sm text-white p-1 rounded-md">
                              Não foi possível prosseguir com o pagamento.
                              Motivo: {values.createTransactionError} <br />
                              Recarregue a página e tente novamente tente
                              novamente com outro cartão
                            </p>
                          )}

                          {matriculationData?.code === "200" &&
                            !isFreeCourse && (
                              <div
                                data-valid={isValidMatriculation}
                                className="bg-green-600 text-white p-3 rounded-md text-sm flex items-center gap-2 mb-4"
                              >
                                <CheckCircle size={32} />A sua matrícula já foi
                                autorizada pelo Detran. Basta concluir o
                                pagamento
                              </div>
                            )}

                          {values.errorOnThreeDsChallenger && (
                            <p className="text-white bg-red-600 rounded-md text-sm p-3">
                              Não foi possível verificar o seu cartão. Tente
                              novamente preenchendo o cartão novamente ou tente
                              outro cartão
                            </p>
                          )}

                          {/* Mensagem de finalização a pedido do Musicflix */}
                          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md mb-4">
                            <p className="font-bold text-center text-red-600">
                              ⚠ Ao realizar a compra deve comparecer ao CFC para realizar a foto do DETRAN e ativar o curso.
                            </p>
                          </div>

                          <button
                            type="submit"
                            className="disabled:opacity-50 uppercase bg-primary text-xl p-3 rounded-lg text-white font-bold"
                            disabled={
                              Boolean(threeDsRefetchResponse?.id) || isLoading
                            }
                          >
                            {threeDsRefetchResponse?.id
                              ? "Aguarde..."
                              : "Finalizar compra"}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              ) : (
                <div
                  data-valid={isValidMatriculation}
                  className="mt-10 data-[valid=true]:bg-green-600 text-white data-[valid=false]:bg-red-600 p-3 rounded-md text-sm flex items-center gap-2 mb-4"
                >
                  <XCircle size={32} />
                  Verificamos com o Detran e neste momento, sua matrícula não
                  foi autorizada para este curso.
                </div>
              )}
            </form>

            {threeDsTransaction?.threeDs.three_ds_method_url && (
              <iframe
                src={threeDsTransaction?.threeDs.three_ds_method_url}
                hidden
              />
            )}

            {isLoading && <LoadingPayment />}
            <Transition
              appear
              show={Boolean(values.threeDsChallenger)}
              as={Fragment}
            >
              <Dialog
                open={Boolean(values.threeDsChallenger)}
                as="div"
                className="relative z-10 focus:outline-none"
                onClose={close}
              >
                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                  <div className="flex min-h-full items-center justify-center p-4">
                    <Dialog.Panel className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0">
                      <Dialog.Title
                        as="h3"
                        className="text-base/7 font-medium text-white"
                      >
                        Complete o desafio para concluir sua compra
                      </Dialog.Title>

                      <IframeRenderer htmlContent={values.threeDsChallenger} />
                    </Dialog.Panel>
                  </div>
                </div>
              </Dialog>
            </Transition>
          </main>
        )}

        <div className="container max-w-7xl text-sm text-gray-500 pb-10">
          <p>
            R. Antônio da Conceição, 262 - Santo Antonio, Montes Claros - MG, 39402-470
            <br /> CNPJ: 57.347.774/0001-00

            <br />
            Todos os direitos reservados © 2025 ST Assessoria em Transporte.
          </p>
          {isFreeCourse ? (
            <p>
              Ao se inscrever no curso {coursesOnCart?.nome || ""} você aceita
              os <Link href="/termos-de-uso">Termos de Uso</Link>, a{" "}
              <Link href="/aviso-de-privacidade">Política de Privacidade</Link>,
              e a{" "}
              <Link href="/politica-de-seguranca-da-informacao">
                Política de Segurança da Informação
              </Link>
            </p>
          ) : (
            <p>
              Ao se inscrever no curso {coursesOnCart?.nome || ""} você
              reconhece que a CNH Digital depende da aprovação no DETRAN e
              aceita os <Link href="/termos-de-uso">Termos de Uso</Link>, a{" "}
              <Link href="/aviso-de-privacidade">Política de Privacidade</Link>,
              e a{" "}
              <Link href="/politica-de-seguranca-da-informacao">
                Política de Segurança da Informação
              </Link>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
