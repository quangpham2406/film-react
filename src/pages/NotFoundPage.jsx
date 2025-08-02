import { useNavigate } from "react-router-dom";
import Button from "../components/button/Button";
const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="absolute text-center -translate-x-1/2 -translate-y-1/2 movies-not-found top-1/2 left-1/2">
        <h2 className="font-semibold tracking-widest capitalize text-8xl text-primary">
          404
        </h2>
        <div className="mt-2 mb-10">
          <h3 className="text-3xl font-medium tracking-widest capitalize text-slate-300">
            oops, this page not found!
          </h3>
          <p className="my-1 text-xl font-light tracking-widest text-slate-500">
            The light might be corrupted.
          </p>
          <span className="text-sm tracking-wide text-primary">
            or the page may have been removed
          </span>
        </div>
        <Button className={"hover:opacity-80"} onClick={() => navigate("/")}>
          go back home
        </Button>
      </div>
    </>
  );
};

export default NotFoundPage;
