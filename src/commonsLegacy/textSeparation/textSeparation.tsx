interface Props {
    text: string;
}

const TextSeparation: React.FC<Props> = ({ text }) => {
    const textSeparation = text.split('\n');

    return (
        <>
            {textSeparation.map((textSegment) => (
                <span key={textSegment}>
                    {textSegment}
                    <br />
                    <br />
                </span>
            ))}
        </>
    );
};

export default TextSeparation;
