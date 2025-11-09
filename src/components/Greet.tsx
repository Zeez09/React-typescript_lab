type GreetProps = {
  name: string;
  messageCount: number;
  isloggedin: boolean;
};

export const Greet = (props: GreetProps) => {
  const { messageCount = 0 } = props;
  return (

    <div>
    <h1>
      {
      props.isloggedin? ` Hello, ${props.name}, you have ${messageCount} unread messages!` : 'Welcome Guest'
    }
    </h1>;

  </div>

  )
  


  
  
}