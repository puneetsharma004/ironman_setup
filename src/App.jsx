import {Hero} from "./Sections/Hero.jsx";
import {Tony02} from "./Sections/Tony02.jsx";
import {WarM03} from "./Sections/WarM03.jsx";
import {Canvas} from "@react-three/fiber";
import {IronMan} from "./3d/IronMan.jsx";

function App() {



  return (
    <>
       <div className="overflow-hidden">

           {/* 3D Background */}
           {/*<Canvas className="fixed top-0 left-0 w-full h-screen z-0">*/}
           {/*    <ambientLight />*/}
           {/*    <directionalLight position={[2, 2, 2]} />*/}
           {/*    <IronMan />*/}
           {/*</Canvas>*/}

           <Hero/>
           <Tony02/>
           <WarM03/>
       </div>


    </>
  )
}

export default App
