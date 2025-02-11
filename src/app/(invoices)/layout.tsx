"use client";

import { styled, Container, Box, ThemeProvider } from "@mui/material";
import React, { useState } from "react";
import Header from "@/app/(invoices)/layout/header/Header";
import Sidebar from "@/app/(invoices)/layout/sidebar/Sidebar";
import { baselightTheme } from "@/constants/theme/DefaultColors";

const MainWrapper = styled("div")(() => ({
  display: "flex",
  minHeight: "100vh",
  width: "100%",
}));

const PageWrapper = styled("div")(() => ({
  display: "flex",
  flexGrow: 1,
  paddingBottom: "60px",
  flexDirection: "column",
  zIndex: 1,
  backgroundColor: "#F1F5F9",
}));

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  return (
    <ThemeProvider theme={baselightTheme}>
      <MainWrapper className="mainwrapper">
        {/* Sidebar */}
        <Sidebar
          isSidebarOpen={true}
          isMobileSidebarOpen={isMobileSidebarOpen}
          onSidebarClose={() => setMobileSidebarOpen(false)}
        />
        {/* Main Wrapper */}
        <PageWrapper className="page-wrapper">
          {/* Header */}
          <Header toggleMobileSidebar={() => setMobileSidebarOpen(true)} />
          {/* PageContent */}
          <Container
            sx={{
              paddingTop: "20px",
              maxWidth: "1200px",
            }}
          >
            {/* Page Route */}
            <Box sx={{ minHeight: "calc(100vh - 170px)" }}>{children}</Box>
            {/* End Page */}
          </Container>
        </PageWrapper>
      </MainWrapper>
    </ThemeProvider>
  );
}
