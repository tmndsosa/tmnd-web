"use client";

import PlatformLoader from "@/components/PlatformLoader";
import useInitializeStore from "@/store/initialize.store";
import { useEffect } from "react";
import { FloatingWhatsApp } from "react-floating-whatsapp";

const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const { isInitialized, setInitialized } = useInitializeStore();

  useEffect(() => {
    setTimeout(() => {
      setInitialized(true);
    }, 1500);
  }, []);

  if (!isInitialized) {
    return <PlatformLoader />;
  }

  return (
    <>
      <FloatingWhatsApp
        avatar="/icons/gear.png"
        accountName="TMND SOSA"
        phoneNumber="2349065063628"
        chatMessage="Hello, how can I help you today?"
        allowClickAway={true}
        notification={true}
        notificationSound={true}
      />
      {children}
    </>
  );
};

export default UserProvider;
