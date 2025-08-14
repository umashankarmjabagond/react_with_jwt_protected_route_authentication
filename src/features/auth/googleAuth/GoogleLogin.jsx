import React, { useEffect } from "react";

const GoogleLogin = ({ onLoginSuccess }) => {
  useEffect(() => {
    window.google.accounts.id.initialize({
      client_id:
        "840467496208-eff5a7522bu0onmkfqgsh3571h194635.apps.googleusercontent.com",
      callback: (response) => {
        // Google returns encoded JWT ID token here
        console.log("Encoded ID Token", response.credential);
        onLoginSuccess(response.credential);
      },
    });
    window.google.accounts.id.renderButton(
      document.getElementById("googleSignInDiv"),
      { theme: "outline", size: "large" }
    );
  }, [onLoginSuccess]);

  return <div id="googleSignInDiv"></div>;
};

export default GoogleLogin;
