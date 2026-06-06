import { jwtDecode } from "jwt-decode";

export default function getUserFromToken(token) {
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);

    return {
      id: decoded[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
      ],
      email:
        decoded[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
        ],
      name: decoded.name,

      role: decoded[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ],

      exp: decoded.exp,
    };
  } catch (err) {
    return null;
  }
}
