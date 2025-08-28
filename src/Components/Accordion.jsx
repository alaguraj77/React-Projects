import React, { useState } from 'react'
import './Accordion.css'



function FAQItems({ Questions, Answers }) {

    const [active, setActive] = useState(false);

    return (
        <>
            <div className="faq-item">
                <div className="faq-Header" onClick={() => {
                    setActive(!active)
                }}>
                    {Questions}
                </div>
                <div className={active ? 'faq-body active' : 'faq-body'}>
                    <div className="faq-body-answers">
                        {Answers}
                    </div>
                </div>
            </div>
        </>
    )
}



function FAQAccordion({ data }) {
    return (
        <>
            <div className="faq-accordion">
                <h2>FAQ's</h2>
                {data.map((item) => (
                    <FAQItems key={item.id} Questions={item.questions} Answers={item.answer}/>
                ))}
            </div>
        </>
    )
}


const data = [
    {
        id: 1, questions: "What is React?", answer: "React is Front end framework to bulid a web applications"
    },
    {
        id: 2, questions: "What is Bable?", answer: "Bable is converts HTML and Javascript Code into jsx"
    },
    {
        id: 3, questions: "What is JSX?", answer: "JSX is javascript with XML"
    }
]

export const Accordion = () => {
    return (
        <>
            <FAQAccordion data={data} />
        </>

    )
}
