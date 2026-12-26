import Shell from "./Shell"
import copy from '../../content/privacy.json';
import {Container,Section} from '../Layout';

export default function Privacy(){return <Shell><article><Container><h1>{copy.h1}</h1><p>{copy.heroText}</p></Container>
{copy.sections.map(s=><Section key={s.id} id={s.id} title={s.title}><p>{s.body}</p></Section>)}
</article></Shell>}
