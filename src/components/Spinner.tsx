interface SpinnerProps{
    label?:string;  // this prop is  optional
}

function Spinner ({label="loading..."}: SpinnerProps){
    return (
        <p role= "status" aira-live="polite">
            {label}
        </p>
    );
}

export default Spinner;