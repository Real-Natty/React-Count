import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus, faUndo } from "@fortawesome/free-solid-svg-icons";

const Buttons = ({ count, setCount }) => {
  const handleRemove = () => {
    setCount(0);
    window.localStorage.removeItem("item-count");
  };
  return (
    <>
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-4">
          <button
            onClick={() => setCount(count - 1)}
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full 
          hover:scale-105 transition-all"
          >
            <FontAwesomeIcon icon={faMinus} />
            Minus
          </button>

          <button
            onClick={() => setCount((prev) => prev + 1)}
            className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full 
          hover:scale-105 transition-all"
          >
            <FontAwesomeIcon icon={faPlus} />
            Add
          </button>
        </div>

        <div>
          <button
            onClick={handleRemove}
            className="flex items-center gap-2 bg-red-500 text-white px-8 py-4 rounded-full 
          hover:scale-105 transition-all"
          >
            <FontAwesomeIcon icon={faUndo} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Buttons;
