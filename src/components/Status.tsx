type StatusProps = {
  status: 'loading' | 'success' | 'error';
}

export const Status = (props: StatusProps) => {
  let message;
  if (props.status === 'loading') {
    message = 'Loading...';
  } else if (props.status === 'success') {
    message = 'data fetched successfully!';
  } else if (props.status === 'error') {
    message = 'Error fetching data';
  }
    return(
        <div>
            <h1>Status - {message}</h1>
        </div>
    )
}