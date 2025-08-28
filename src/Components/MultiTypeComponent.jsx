export const MultiTypeComponent = (props) => {
    const { name } = props;
    const { age } = props;
    const { value } = props;
    return (
        <>
            
           <p>Multicomponent,The value is {name}{age}{value}</p>
        </>


    )
}
