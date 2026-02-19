type Module = { name: string; noLectures: number; noPracticals: number };

type CourseModulesProps = {
  course: string;
  modules: Module[];
};

const Demo = ({ course, modules }: CourseModulesProps) => {
  return (
    <div>
      <h1>{course}</h1>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>No lectures</th>
            <th>No practicals</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{modules[0].name}</td>
            <td>{modules[0].noLectures}</td>
            <td>{modules[0].noPracticals}</td>
          </tr>
          <tr>
            <td>{modules[1].name}</td>
            <td>{modules[1].noLectures}</td>
            <td>{modules[1].noPracticals}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export { Demo };