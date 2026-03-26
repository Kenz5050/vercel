"use client"

import Image from "next/image";
import styles from "./page.module.css";
import Homepage from "../components/home_page";



import React, { useEffect, useState } from 'react'

export default function Home() {
  return (
    <div className={styles.page}>
      <Homepage />
    </div>
  );
}



