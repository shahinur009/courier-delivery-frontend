
function Spinner() {
  return (
    <div className="flex justify-center items-center min-h-64">
      <div className="loading-bars">
        <div></div>
        <div></div>
        <div></div>
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default Spinner;
