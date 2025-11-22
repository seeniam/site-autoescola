import React from "react";

interface TableProps {
  title: string;
  headers: string[];
  rows: string[][];
}

const CourseTable: React.FC<TableProps> = ({ title, headers, rows }) => {
  return (
    <div className="w-full mx-auto mt-6 p-4">
      {/* Título principal */}
      <div className="text-center text-2xl font-bold bg-yellow-500 text-white p-4 rounded-t-lg">
        {title}
      </div>

      {/* Tabela com colunas flexíveis */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white border border-red-300 p-4 rounded-b-lg"
       style={{ backgroundColor: 'rgb(255, 225, 149)' }}>
        {headers.map((header, index) => (
          <div key={index} className="flex flex-col bg-yellow-100 p-4 border border-red-200">
            <h2 className="font-bold text-center mb-3">{header}</h2>
            <ul className="text-sm text-left">
              {rows[index].map((rowItem, idx) => (
                <li key={idx} className="mb-2">
                  {rowItem}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseTable;
