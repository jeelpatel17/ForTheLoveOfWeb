// import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { addUser, removeUser } from "../utils/userSlice";
import { NETFLIX_LOGO, USER_AVATAR } from "../utils/constants";

const Header = (userState) => {
  let dispatch = useDispatch();
  let navigate = useNavigate();
  let user = useSelector((store) => store.user);
  let handleSignOut = () => {
    // if (user) {
    //   console.log("user is logged in");
    signOut(auth)
      .then(() => {
        //   navigate("/");
      })
      .catch((error) => {
        navigate("/Error");
      });
    // } else {
    //   console.log("user is not logged in");
    //   navigate("/login");
    // }
  };

  // console.log(user);

  useEffect(() => {
    let unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="flex absolute w-full justify-around items-center">
      <Link to={"/"}>
        <div className="w-48">
          <img alt="netflix-logo" src={NETFLIX_LOGO} />
        </div>
      </Link>
      <div className="flex items-center gap-6">
        {!user ? (
          //   <button className="inline-flex justify-center gap-x-1.5 rounded-md bg-transparent px-3 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-gray-300">

          //     English
          //     <ChevronDownIcon
          //       aria-hidden="true"
          //       className="-mr-1 h-5 w-8 text-white"
          //     />
          //   </button>
          <select
            className="bg-transparent px-3 py-1 text-white outline outline-1 outline-gray-300 rounded-md font-semibold"
            // value={`English`}
          >
            <option className="bg-transparent text-white" value="English">
              English
            </option>

            <option className="bg-transparent text-white" value="French">
              French
            </option>
          </select>
        ) : (
          <img alt="profile" src={user?.photoURL} />
        )}

        {user ? (
          <button
            onClick={handleSignOut}
            className="bg-red-600 font-semibold text-white py-1 px-4 rounded-sm"
          >
            Sign Out
          </button>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default Header;
