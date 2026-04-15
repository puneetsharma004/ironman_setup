import { useGLTF } from '@react-three/drei'

export function IronMan() {
    const { scene } = useGLTF('/3d/iron_man.glb')
    return <primitive object={scene} scale={2} />
}