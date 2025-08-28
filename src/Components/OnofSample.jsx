import { PropTypes } from "prop-types";

export const OnofSample = (props) => {

    const { color } = props;
    return (
        <>
            <p>This Msg From Oneof sample {color}</p>
            <p style={{ background: color }}>This Msg From Oneof sample {color}</p>
            <p style={{ color: color }}>This Msg From Oneof sample {color}</p>
        </>
    )
}

OnofSample.propTypes = {
    color: PropTypes.oneOf(["green", "red", "yellow"]).isRequired
}