export type MatriculationRoot = {
    code: string
    message: string
    aluno: Student
    matricula: MatriculationData
  }
  
  export interface Student {
    id: number
    name: string
    email: string
    identifier: string
    register: any
    address: string
    phone: string
    active: boolean
  }
  
  export interface MatriculationData {
    id: number
    number: string
    course: string
    student_identifier: string
    training_center: string
    state: string
    active: any
    activation_status_code: any
    activation_status_description: any
  }

  export type MatriculationErrorResponse = {
    code:string
    message:string
    id:number
  }