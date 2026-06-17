import { Heading } from './components/Heading';
import './styles/global.css';
import './styles/theme.css';

export function App() {
  return (
    <>
      <Heading attr={123} attr2='String'>Olá, Mundo!</Heading>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veniam ipsam
        explicabo in soluta repudiandae unde praesentium laborum accusantium
        saepe, quia, ullam voluptate? Assumenda et magnam dolores eos pariatur
        reiciendis sequi!
      </p>
    </>
  );
}
