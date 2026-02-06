import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";
import "../styles/usersTable.scss";
import UserActionsMenu from "../components/userActionsMenu";
import { GoFilter } from "react-icons/go";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import UsersFilter from "../components/usersFilter";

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

  const total = users.length;
  const totalPages = Math.ceil(total / perPage);

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;
  const [showFilter, setShowFilter] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  const visibleUsers = filteredUsers.slice(start, end);
  const [activeMenuIndex, setActiveMenuIndex] = useState<number | null>(null);



  useEffect(() => {
    getUsers()
      .then(data => {
        setUsers(data);
        setFilteredUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.log("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  const applyFilter = (values: any) => {
    let result = [...users];

    if (values.organization) {
      result = result.filter(
        u => u.organization === values.organization
      );
    }

    if (values.username) {
      result = result.filter(u =>
        u.username
          .toLowerCase()
          .includes(values.username.toLowerCase())
      );
    }

    if (values.email) {
      result = result.filter(u =>
        u.email.toLowerCase().includes(values.email.toLowerCase())
      );
    }

    if (values.phone) {
      result = result.filter(u =>
        u.phone.includes(values.phone)
      );
    }

    if (values.status) {
      result = result.filter(
        u => u.status === values.status
      );
    }

    setFilteredUsers(result);
    setCurrentPage(1);
  };

  const resetFilter = () => {
    setFilteredUsers(users);
  };



  if (loading) return <p className="loading">Loading users...</p>;

  return (
    <div className="dashboard">

      {showFilter && (
        <UsersFilter
          onFilter={applyFilter}
          onReset={resetFilter}
          close={() => setShowFilter(false)}
        />
      )}

      <div className="table-wrapper">
        <div className="table-header">
          <span>
            Organization
            <GoFilter onClick={() => setShowFilter(!showFilter)} />
          </span>

          <span>Username <GoFilter onClick={() => setShowFilter(!showFilter)} /></span>
          <span>Email <GoFilter onClick={() => setShowFilter(!showFilter)} /></span>
          <span>Phone number <GoFilter onClick={() => setShowFilter(!showFilter)} /></span>
          <span>Date joined <GoFilter onClick={() => setShowFilter(!showFilter)} /></span>
          <span>Status <GoFilter onClick={() => setShowFilter(!showFilter)} /></span>
          <span></span>
        </div>

        {visibleUsers.length === 0 ? (
          <div className="no-user">
            <p>No user found for this filter</p>

            <button
              className="reset-btn"
              onClick={() => {
                resetFilter();
                setCurrentPage(1);
              }}
            >
              Reset Filter
            </button>
          </div>
        ) : (

          visibleUsers.map((user, index) => (
            <div className="table-row" key={index}>
              <span>{user.organization}</span>
              <span>{user.username}</span>
              <span>{user.email}</span>
              <span>{user.phone}</span>
              <span>{user.dateJoined}</span>

              <span className={`status ${user.status.toLowerCase()}`}>
                {user.status}
              </span>

              <UserActionsMenu
                user={user}
                isOpen={activeMenuIndex === index}
                setActive={() =>
                  setActiveMenuIndex(activeMenuIndex === index ? null : index)
                }
                close={() => setActiveMenuIndex(null)}
              />
            </div>
          ))
        )}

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
