export type CoursesDataTypes = {
  id: number;
  title: string;
  slug: string;
  duration: string;
  banner: string;
  content: string;
  page_content: {
    title: string;
    short_description: string;
    see_how_title: string;
    see_how_description: string;
    course_video: string;
    course_mockup: string;
  };
  tableData: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  teachers: ITeacher[];
  codigoCurso: number;
  code: string;
  amount: number;
  image_url: string;
  meta_tags: string;
};

interface ITeacher {
  id: number;
  name: string;
  resume: string;
  image: string;
  image_file_name: string;
}
