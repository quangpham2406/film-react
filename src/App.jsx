import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import "swiper/scss";
import Main from "./components/layout/Main";
import NotFoundPage from "./pages/NotFoundPage";
// import MoviesSearch from "./pages/MovieSearch";
// import HomePage from "./pages/HomePage";
// import Banner from "./components/banner/Banner";
// import MoviesPage from "./pages/MoviesPage";
// import MovieDetailPage from "./pages/MovieDetailPage";

const HomePage = lazy(() => import("./pages/HomePage"));
const Banner = lazy(() => import("./components/banner/Banner"));
const MoviesPage = lazy(() => import("./pages/MoviesPage"));
const MovieDetailPage = lazy(() => import("./pages/MovieDetailPage"));

function App() {
  return (
    <>
      <Suspense fallback={<></>}>
        <Routes>
          <Route element={<Main></Main>}>
            <Route
              path="/"
              element={
                <>
                  <Banner></Banner>
                  <HomePage></HomePage>
                </>
              }
            ></Route>
            <Route
              path="/movies"
              element={
                <MoviesPage></MoviesPage>
                // {/* <MoviesPageWithPaginate /> */}
                // <>This is movies page</>
              }
            ></Route>
            <Route
              path="/movie/:movieId"
              element={
                <MovieDetailPage></MovieDetailPage>
                // <>This is movies page</>
              }
            ></Route>
          </Route>
          <Route path="*" element={<NotFoundPage></NotFoundPage>}></Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
