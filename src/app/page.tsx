import LandingPage from "@/components/landingPage/landingPage";
import TodoPage from "../commons/todoPage/todoPage";

const Home: React.FC = () => {
    return (
        <>
            <TodoPage />
            <LandingPage />
            Home
        </>
    )
}

export default Home;