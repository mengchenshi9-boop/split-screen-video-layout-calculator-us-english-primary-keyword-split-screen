import Shell from "./Shell"
import copy from '../../content/contact.json';
import {Container,Section} from '../Layout';
import ContactForm from './ContactForm';
export default function Contact(){return <Shell><article><Container><h1>{copy.h1}</h1><p>{copy.heroText}</p><ContactForm/></Container>
{copy.sections.map(s=><Section key={s.id} id={s.id} title={s.title}><p>{s.body}</p></Section>)}
</article></Shell>}
