const Status = ({error_message, loading}) => {

    return(
        <div>
            {error_message && <strong>Error Message: {error_message}</strong>}
            {loading && <h1>LOADING...</h1>}
        </div>
    );
}

export default Status;