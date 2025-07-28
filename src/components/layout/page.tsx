import { AppBar, Button, Typography, Box, Toolbar } from "@mui/material";
import { Dashboard as DashboardIcon, Logout as LogoutIcon, People as PeopleIcon ,Assessment as AssessmentIcon} from "@mui/icons-material";
import { useRouter } from "next/navigation";

export const DashboardLayout = () => {
    const router = useRouter();

    const handleLogout = () => {      
        document.cookie = 'auth-token=; path=/; max-age=0; SameSite=Strict';        
        router.push('/login');
    };

    return (
        <>
            <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid #eee', zIndex: 1201 }}>
                <Toolbar sx={{ 
                    minHeight: { xs: 56, sm: 64 }, 
                    px: { xs: 2, sm: 3, md: 4 } 
                }}>
    
                    <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                        {/* <Image 
                            src="/company-logo.png" 
                            alt="Logo" 
                            width={isMobile ? 24 : 28} 
                            height={isMobile ? 24 : 28} 
                            style={{ marginRight: isMobile ? 6 : 8 }} 
                        /> */}
                        <Typography
                            variant="h6"
                            sx={{ 
                                color: 'primary.main', 
                                fontWeight: 700, 
                                mr: { xs: 2, sm: 3 }, 
                                letterSpacing: 0.5, 
                                fontSize: { xs: 16, sm: 18 }, 
                                cursor: 'pointer',
                               
                            }}
                            onClick={() => router.push('/dashboard')}
                        >
                            ERP Portal
                        </Typography>
                    
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
                            <Button
                                startIcon={<DashboardIcon />}
                                sx={{ 
                                    color: 'grey.900', 
                                    fontWeight: 600, 
                                    textTransform: 'none', 
                                    mx: 1,
                                    fontSize: { sm: 14, md: 15 },
                                    px: { sm: 1.5, md: 2 },
                                    py: { sm: 0.75, md: 1 }
                                }}
                                onClick={() => router.push('/dashboard')}
                            >
                                Dashboard
                            </Button>
                            <Button
                                startIcon={<PeopleIcon />}
                                sx={{ 
                                    color: 'grey.900', 
                                    fontWeight: 600, 
                                    textTransform: 'none', 
                                    mx: 1,
                                    fontSize: { sm: 14, md: 15 },
                                    px: { sm: 1.5, md: 2 },
                                    py: { sm: 0.75, md: 1 }
                                }}
                                onClick={() => router.push('/dashboard/employeeManagement')}
                            >
                                Employee Management
                            </Button>
                            <Button
                                startIcon={<AssessmentIcon />}
                                sx={{ 
                                    color: 'grey.900', 
                                    fontWeight: 600, 
                                    textTransform: 'none', 
                                    mx: 1,
                                    fontSize: { sm: 14, md: 15 },
                                    px: { sm: 1.5, md: 2 },
                                    py: { sm: 0.75, md: 1 }
                                }}
                                onClick={() => router.push('/dashboard/attendanceReports')}
                            >
                                Attendance Reports
                            </Button>
                        </Box>
                    </Box>
                    
                    <Button
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                        sx={{
                            color: 'grey.600',
                            fontWeight: 500,
                            textTransform: 'none',
                            px: { xs: 2, sm: 2.5 },
                            py: { xs: 0.75, sm: 1 },
                            borderRadius: 2,
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            fontSize: { xs: 12, sm: 13 },
                            transition: 'all 0.2s ease',
                            '&:hover': {
                                bgcolor: 'rgba(244, 67, 54, 0.04)',
                                borderColor: 'rgba(244, 67, 54, 0.2)',
                                color: 'error.main',
                                transform: 'translateY(-1px)',
                                boxShadow: '0 2px 8px rgba(244, 67, 54, 0.1)'
                            }
                        }}
                    >
                        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                            Logout
                        </Box>
                    </Button>
                </Toolbar>
            </AppBar>
        </>
    );
}