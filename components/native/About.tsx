import Shell from "./Shell"
import copy from '../../content/about.json';
import {Container,Section} from '../Layout';

export default function About(){return <Shell><article><Container><h1>{copy.h1}</h1><p>{copy.heroText}</p></Container>
{copy.sections.map(s=><Section key={s.id} id={s.id} title={s.title}><p>{s.body}</p></Section>)}
<Container>
<a href="/">{copy.ctas[0].label}</a></Container></article></Shell>}
