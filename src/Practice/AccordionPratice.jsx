import React from 'react'

const AccordionAns = ({ Qustions, Answers }) => {
    return (
        <>
            <div className="overall-Container" style={{border:"1px solid black",maxWidth:"700px",margin:"auto 0px"}}>
                <div className="Qustions">
                    <span>{Qustions}</span>{Answers}
                </div>
                <div className="Answers">
                    {Answers}
                </div>
            </div>

        </>
    )
}


const AccordionQus = ({ data }) => {
    return (
        <>
            <h1>Qustions</h1>
            {data.map((data) => (
                <AccordionAns key={data.id} Qustions={data.Qustions} Answers={data.Answers} />
            ))
            }
        </>
    )
}

const data = [
    { id: 1, Qustions: "Who is the King of Cricket", Answers: "Virat Kohli" },
    { id: 2, Qustions: "Who is the Mr.Fixit Of Cricket", Answers: "Steve Smith" },
    { id: 3, Qustions: "Which person is called Ailen", Answers: "AB De Velliers" }
]

export const AccordionPratice = () => {
    return (
        <>
            <AccordionQus data={data} />
        </>
    )
}
