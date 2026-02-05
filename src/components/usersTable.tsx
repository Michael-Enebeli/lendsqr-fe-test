import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";
import "../styles/usersTable.scss";
import { BsThreeDotsVertical } from "react-icons/bs";
import { GoFilter } from "react-icons/go";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

interface User {
  organization: string;
  username: string;
  email: string;
  phone: string;
  dateJoined: string;
  status: string;
}

const UsersTable = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const total = users.length;           // 500
  const totalPages = Math.ceil(total / perPage);

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  const visibleUsers = users.slice(start, end);



  useEffect(() => {
    getUsers()
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.log("Error fetching users:", err);
        setLoading(false);
      });
  }, []);



  if (loading) return <p className="loading">Loading users...</p>;

  return (
    <div className="dashboard">

      <div className="table-wrapper">
        <div className="table-header">
          <span>Organization <GoFilter /></span>
          <span>Username <GoFilter /></span>
          <span>Email <GoFilter /></span>
          <span>Phone number <GoFilter /></span>
          <span>Date joined <GoFilter /></span>
          <span>Status <GoFilter /></span>
          <span></span>
        </div>

        {visibleUsers.map((user, index) => (
          <div className="table-row" key={index}>
            <span>{user.organization}</span>
            <span>{user.username}</span>
            <span>{user.email}</span>
            <span>{user.phone}</span>
            <span>{user.dateJoined}</span>

            <span className={`status ${user.status.toLowerCase()}`}>
              {user.status}
            </span>

            <span className="actions">
              <BsThreeDotsVertical />
            </span>
          </div>
        ))}
      </div>
      <div className="pagination">

        <div className="showing">
          Showing
          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setCurrentPage(1);        // reset to page 1
            }}
          >
            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
          out of 500
        </div>

        <div className="pages">
          <button
            className="arrow"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
          >
            <IoIosArrowBack />
          </button>

          {currentPage === 1 ? (
            <>
              {[1, 2, 3].map(page => (
                <button
                  key={page}
                  className={page === currentPage ? "active" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <span>...</span>

              <button
                className={currentPage === totalPages - 1 ? "active" : ""}
                onClick={() => setCurrentPage(totalPages - 1)}
              >
                {totalPages - 1}
              </button>

              <button
                className={currentPage === totalPages ? "active" : ""}
                onClick={() => setCurrentPage(totalPages)}
              >
                {totalPages}
              </button>
            </>
          ) : (
            /* AFTER INTERACTION – NORMAL SMART BEHAVIOR */
            [...Array(totalPages)].map((_, i) => {
              const page = i + 1;

              if (
                page === 1 ||
                page === totalPages ||
                Math.abs(page - currentPage) <= 1
              ) {
                return (
                  <button
                    key={page}
                    className={page === currentPage ? "active" : ""}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                );
              }

              if (page === 2 || page === totalPages - 1) {
                return <span key={page}>...</span>;
              }

              return null;
            })
          )}

          <button
            className="arrow"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
          >
            <IoIosArrowForward />
          </button>
        </div>


      </div>

    </div>



  );
};

export default UsersTable;
