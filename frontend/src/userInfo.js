   export const getUserInfo = () => {
    const loggeduser =  localStorage.getItem("user");
    console.log("-----LoggedUSer-----", loggeduser);
    return loggeduser ? JSON.parse(loggeduser): null;
  };