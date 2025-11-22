import React from 'react';
import Link from 'next/link';

interface TermsProps {
  courseName: string; // Propriedade para o nome do curso
}
export const Terms = ({courseName }: TermsProps) => {
  return (
    <div className="flex items-center gap-1 text-justify">
      <label htmlFor="termos" className="text-justify">
        {`Ao se inscrever no curso `}<strong>{courseName}</strong>{`, você está ciente de que a conclusão bem-sucedida do curso na CNH Digital depende da realização de prova teórica junto ao DETRAN (Departamento Estadual de Trânsito) onde você possui o prontuário de sua CNH (Carteira Nacional de Habilitação). Ao concordar com estes termos, você reconhece sua responsabilidade em cumprir os requisitos adicionais estabelecidos pelo DETRAN para validar sua certificação.`}
        <Link target='_blank' href="/termos-de-uso" className='text-blue-800'> Termos de Uso</Link>,
        <Link target='_blank' href="/aviso-de-privacidade" className='text-blue-800'> a Política de Privacidade</Link>,
        <Link target='_blank' href="/politica-de-seguranca-da-informacao" className='text-blue-800'> e a Política de Segurança da Informação. </Link>
      </label>
    </div>
  );
}
