

// export const dummyUsers = [
//   { id: 'admin1', password: 'adminpass', role: 'admin' },
//   { id: 'checker1', password: 'checkpass', role: 'checker' },
//   { id: 'client1', password: 'clientpass', role: 'client' },
// ];




export async function authenticateUser(userId, password) {
  // const fetchData = async () => {
  //   try {
  //     const res = await fetch("http://localhost:5000/api/usrinfo");
  //     const data = await res.json();
  //     console.log(data);
  //     return data;
  //   } catch (err) {
  //     console.error("Error fetching user info:", err);
  //     return "Error fetching user info"
  //   }
  // };

  // const UsersData = fetchData();

  const res = await fetch("http://localhost:5000/api/usrinfo");
  const UsersData = await res.json();

  // console.log(UsersData);
  // Define the verification function
  const isMatch = (user) => user.userId === userId && user.password === password;

  // Use it inside .find()
  const matchedUser = UsersData.find(isMatch);

  // console.log("Matched User:", matchedUser);

  // return dummyUsers.find(
  //   (user) => user.id === userId && user.password === password
  // );
  return matchedUser;
}

export async function getUserDatail(id) {
  const res = await fetch(`http://localhost:5000/api/getinfo?id=${id}`)
  const fullDatail = await res.json();
  // const isMatch = (user) => user.id === id;
  // const matchedUser = fullDatail.find(isMatch);
  // return matchedUser;
  
  return fullDatail;
}
