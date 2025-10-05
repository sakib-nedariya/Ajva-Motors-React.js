import { Trash2 } from "lucide-react";
import { useState } from "react";
import "../assets/css/pages/admin/deleteModal.css";

const DeleteModal = ({ onDelete, label = "item" }) => {
    const [openModal, setOpenModal] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [error, setError] = useState("");
    const [otp, setOtp] = useState("");

    const handleChange = (e) => {
        setInputValue(e.target.value);
        if (error) setError(""); // Clear error when user starts typing
    };

    const generateOTP = () => {
        return Math.floor(1000 + Math.random() * 9000).toString(); // return as string
    };

    const handleOpenModal = () => {
        const newOtp = generateOTP();
        setOtp(newOtp);
        setOpenModal(true);
    };

    const handleDelete = () => {
        if (inputValue === otp) {
            onDelete();
            setError("");
            setInputValue("");
            setOtp("");
            setOpenModal(false);
        } else {
            setError(`Enter ${otp} to confirm delete ${label}`);
        }
    };

    const handleCancel = () => {
        setOpenModal(false);
        setInputValue("");
        setError("");
        setOtp("");
    };

    return (
        <>
            <button
                style={{
                    padding: "0px",
                }}
                className="action_btn delete_btn"
                id="modal-btn"
                onClick={handleOpenModal}
                title={`Delete ${label}`}
            >
                <Trash2 size={16} />
            </button>

            {openModal && (
                <div className="delete_modal_overlay">
                    <div className="delete_modal_content">
                        <div className="delete_modal_header">
                            <h3 className="delete_modal_title">Confirm Delete</h3>
                        </div>

                        <div className="delete_modal_body">
                            <p className="delete_modal_message">
                                Are you sure you want to delete this {label}?
                            </p>

                            <p className="delete_modal_instruction">
                                Enter <strong>{otp}</strong> to confirm deletion:
                            </p>

                            <input
                                type="text"
                                placeholder={`Enter ${otp} to confirm`}
                                className={`delete_modal_input ${error ? "delete_input_error" : ""}`}
                                value={inputValue}
                                onChange={handleChange}
                                autoFocus
                            />

                            {error && <p className="delete_modal_error">{error}</p>}
                        </div>

                        <div className="delete_modal_actions">
                            <button className="delete_modal_cancel" onClick={handleCancel}>
                                Cancel
                            </button>
                            <button className="delete_modal_delete" onClick={handleDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DeleteModal;
