import { PropTypes } from "prop-types";

export const FunctionSample = (props) => {
    const { handleclick } = props;
    return (
        <>
            <p>Button</p>
            <button onClick={handleclick}>Click Me!!</button>
        </>
    )
}
FunctionSample.propTypes = {
    handleclick: PropTypes.func.isRequired
}
