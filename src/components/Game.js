function Football(props) {
//   const shoot = (a,b) => {
//     alert(b.type);
//   }

//   return (
//     // <button onClick={shoot}>Take the shot!</button>
//     <button onClick={(event) => shoot("Goal!", event)}>Take the shot!</button>
//   );

    const isGoal = props.isGoal;
    return (
    <>
      { isGoal ? <MadeGoal/> : <MissedGoal/> }
    </>
  );
}

function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>Goal!</h1>;
}

export default Football;