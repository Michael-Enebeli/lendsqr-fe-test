import { useState } from "react";
import "../styles/usersFilter.scss";
import { HiMiniCalendarDateRange } from "react-icons/hi2";

interface Props {
    onFilter: (values: any) => void;
    onReset: () => void;
    close: () => void;
}

const UsersFilter = ({ onFilter, onReset, close }: Props) => {
    const [form, setForm] = useState({
        organization: "",
        username: "",
        email: "",
        date: "",
        phone: "",
        status: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="filter-panel">
            <label>Organization</label>
            <select name="organization" value={form.organization} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Lendsqr">Lendsqr</option>
                <option value="Irorun">Irorun</option>
                <option value="Lendstar">Lendstar</option>
            </select>

            <label>Username</label>
            <input
                name="username"
                placeholder="User"
                value={form.username}
                onChange={handleChange}
            />

            <label>Email</label>
            <input
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
            />

            <label>Date</label>

            <div className="date-wrapper">
                <input
                    type="text"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    placeholder="Date"
                    id="dateInput"
                />

                <HiMiniCalendarDateRange
                    className="calendar-icon"
                    onClick={() => {
                        const input = document.getElementById("dateInput") as HTMLInputElement | null;

                        input?.focus();

                        if (input && "showPicker" in input) {
                            (input as any).showPicker();
                        }
                    }}
                />
            </div>



            <label>Phone Number</label>
            <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
            />

            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Blacklisted">Blacklisted</option>
                <option value="Inactive">Inactive</option>
            </select>

            <div className="actions">
                <button
                    className="reset"
                    onClick={() => {
                        setForm({
                            organization: "",
                            username: "",
                            email: "",
                            date: "",
                            phone: "",
                            status: "",
                        });

                        onReset();
                    }}
                >
                    Reset
                </button>


                <button
                    className="filter"
                    onClick={() => {
                        onFilter(form);
                        close();
                    }}
                >
                    Filter
                </button>
            </div>
        </div>
    );
};

export default UsersFilter;
