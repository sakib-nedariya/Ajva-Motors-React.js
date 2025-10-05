import React, { useEffect, useState } from 'react'
import { MoreVertical } from 'lucide-react'
import '../../../assets/css/pages/admin/contact.css'
import { toast } from "react-toastify";
import axiosInstant from '../../../utils/axiosInstant'
import DeleteModal from '../../../components/DeleteModal';

const API_URL = import.meta.env.VITE_API_URL;

const Contact = () => {
    const [contacts, setContacts] = useState([])
    const [activeTab, setActiveTab] = useState('new') // default set to 'new'
    const [openMenuId, setOpenMenuId] = useState(null)

    const fetchContact = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getContact`);
            setContacts(response.data);
        } catch (error) {
            toast.error("Error fetching Contacts!");
            console.error('Error fetching contacts:', error);
        }
    };

    useEffect(() => {
        fetchContact();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axiosInstant.delete(`${API_URL}/deleteContact/${id}`);
            fetchContact();
            toast.success("Contact deleted successfully!");
        } catch (error) {
            toast.error("Error deleting Contact!");
            console.error("Failed to delete contact:", error);
        }
    };

    const toggleMenu = (id) => {
        setOpenMenuId(openMenuId === id ? null : id);
    };

    const handleMenuAction = async (action, contactId) => {
        setOpenMenuId(null);
        try {
            // Map action to status number


            await axiosInstant.put(`${API_URL}/updateContactStatus/${contactId}`, {
                status: action
            });

            // Update active tab to show the contact in its new category
            setActiveTab(action);
            fetchContact();

            // Show appropriate toast message
            // switch (action) {
            //     case 'new':
            //         toast.info(Contact marked as New!);
            //         break;
            //     case 'success':
            //         toast.success(Contact marked as Success!);
            //         break;
            //     case 'reject':
            //         toast.error(Contact marked as Rejected!);
            //         break;
            //     case 'spam':
            //         toast.warning(Contact marked as Spam!);
            //         break;
            //     default:
            //         break;
            // }
        } catch (error) {
            toast.error(`Error updating contact status!`);
            console.error('Error updating contact status:', error);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.menu-container')) {
                setOpenMenuId(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const getFilteredContacts = () => {
        return contacts.filter(contact => contact.status === activeTab);

    };



    const currentContacts = getFilteredContacts();

    return (
        <div className="contact_container">
            <div className="contact_header">
                <h1 className="contact_title">Contact Information</h1>
            </div>

            {/* Tabs Section */}
            <div className="contact_tabs">
                <button
                    className={`contact_tab ${activeTab === 'new' ? 'active' : ''}`}
                    onClick={() => setActiveTab('new')}
                >
                    New
                </button>
                <button
                    className={`contact_tab ${activeTab === 'success' ? 'active' : ''}`}
                    onClick={() => setActiveTab('success')}
                >
                    Success
                </button>
                <button
                    className={`contact_tab ${activeTab === 'reject' ? 'active' : ''}`}
                    onClick={() => setActiveTab('reject')}
                >
                    Reject
                </button >
                <button
                    className={`contact_tab ${activeTab === 'spam' ? 'active' : ''}`}
                    onClick={() => setActiveTab('spam')}
                >
                    Spam
                </button >
            </div >

            {/* Table Section */}
            <div className="contact_table_container" >
                <table className="contact_table">
                    <thead className="contact_table_header">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile Number</th>
                            <th>Message</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentContacts.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="contact_table_cell no_data">
                                    No contacts found in {activeTab} category
                                </td>
                            </tr>
                        ) : (
                            currentContacts.map((contact, index) => (
                                <tr key={contact.id} className="contact_table_row">
                                    <td className="contact_table_cell">{index + 1}</td>
                                    <td className="contact_table_cell">{contact.name}</td>
                                    <td className="contact_table_cell">{contact.email}</td>
                                    <td className="contact_table_cell">{contact.mobile_no}</td>
                                    <td className="contact_table_cell">{contact.message}</td>
                                    <td className="contact_table_cell">
                                        <div className="contact_actions">
                                            <div className="menu-container">
                                                <button
                                                    className="menu-button"
                                                    onClick={() => toggleMenu(contact.id)}
                                                >
                                                    <MoreVertical size={16} />
                                                </button>
                                                {openMenuId === contact.id && (
                                                    <div className="dropdown-menu">
                                                        <button
                                                            className="dropdown-item new"
                                                            onClick={() => handleMenuAction('new', contact.id)}
                                                        >
                                                            New
                                                        </button>
                                                        <button
                                                            className="dropdown-item success"
                                                            onClick={() => handleMenuAction('success', contact.id)}
                                                        >
                                                            Success
                                                        </button>
                                                        <button
                                                            className="dropdown-item reject"
                                                            onClick={() => handleMenuAction('reject', contact.id)}
                                                        >
                                                            Reject
                                                        </button>
                                                        <button
                                                            className="dropdown-item spam"
                                                            onClick={() => handleMenuAction('spam', contact.id)}
                                                        >
                                                            Spam
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                            <DeleteModal
                                                onDelete={() => handleDelete(contact.id)}
                                                label={`Contact "${contact.name}"`}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Contact;
