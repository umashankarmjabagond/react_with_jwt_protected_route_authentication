import { useEffect, useState } from "react";
import axiosApi from "../../config/services";

const UserDetails = () => {
  const [userData, setUserData] = useState([]);
  const token = localStorage.getItem("token");

  console.log("userData", userData);

  const userDataFunction = async () => {
    try {
      const userProfileData = await axiosApi.get(
        "http://localhost:3002/user/getUserProfile",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("userProfileData", userProfileData);

      setUserData([userProfileData.data.user]);
    } catch (err) {
      // if (err.status === 401) {
      //   navigate("/signin");
      // }
      console.log("err", err);
    }
  };

  useEffect(() => {
    userDataFunction();
  }, []);

  const handleDelete = (data) => {
    setUserData(
      userData.filter((filterData) => {
        return data.id !== filterData.id;
      })
    );
  };

  const handleEdit = (data) => {
    setUserData((prev) => {
      return prev.map((data2) => {
        if (data2.id === data.id) {
          return { ...data2, name: "Updated you name" };
        } else {
          return data2;
        }
      });
    });
  };

  const extractNameFromEmail = (email) => {
    console.log("function called");
    const splittedValue = email.split("@");
    console.log("splittedValue", splittedValue[0]);
    return splittedValue[0];
  };

  // const nestedRray = [1, 2, 4, [4, 5, [2, 7], 6], 98, 45];

  return (
    <>
      <div>user I am user</div>

      {userData?.map((data) => {
        return (
          <div key={`data${data._id}`}>
            <b>user name : </b> <span>{extractNameFromEmail(data.email)}</span>
            <br />
            <b>role : </b> <span>{data.role}</span>
            <br />
            <br />
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                item: "center",
                gap: "20px",
              }}
            >
              <button
                style={{ background: "green" }}
                onClick={() => handleEdit(data)}
              >
                edit
              </button>
              <button
                style={{ background: "red" }}
                onClick={() => handleDelete(data)}
              >
                delete
              </button>

              <button
                style={{ background: "green" }}
                onClick={userDataFunction}
              >
                refresh
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default UserDetails;
