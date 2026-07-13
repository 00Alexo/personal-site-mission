import { Typewriter } from "react-simple-typewriter";
import AnimatedBg from "../components/AnimatedBg";

const Home = () => {
    return (
        <div className="relative flex justify-center items-center h-[calc(100vh-4rem)] text-white font-semibold text-4xl">
            <Typewriter
                words={['Alex', 'Your favorite developer', 'Nothing special on here for now']}
                loop={false}
                cursor
                cursorStyle="_"
                typeSpeed={100}
            />
        </div>
    );
}
 
export default Home;