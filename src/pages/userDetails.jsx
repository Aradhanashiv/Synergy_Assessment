import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const UserDetails = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      const data = await response.json();

      setUser(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold text-pink-600 mb-6">
          User Details
        </h1>

        <div className="space-y-4">

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Username:</strong> {user.username}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Phone:</strong> {user.phone}
          </p>

          <p>
            <strong>Website:</strong> {user.website}
          </p>

          <p>
            <strong>Company:</strong> {user.company?.name}
          </p>

          <p>
            <strong>City:</strong> {user.address?.city}
          </p>

        </div>

        <Link
          to="/"
          className="inline-block mt-6 bg-pink-600 text-white px-5 py-2 rounded hover:bg-pink-700"
        >
          ← Back
        </Link>

      </div>
    </div>
  );
};

export default UserDetails;