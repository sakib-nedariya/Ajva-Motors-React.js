import React, { useEffect, useState } from "react";
import styles from "../../assets/css/layout/admin/footer.module.css";

const URL = import.meta.env.VITE_API_URL;

const Footer = () => {

  return (
    <>
      <footer className={styles.footer}>
        <p className="pt-1">© 2025, Ajva Motor. All rights reserved.</p>
      </footer>
    </>
  )
};

export default Footer;
