import { useEffect, useRef, useState } from 'react';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import NotFound from 'components/share/not.found';
import LoginPage from 'pages/auth/login';
import RegisterPage from 'pages/auth/register';
import LayoutAdmin from 'components/admin/layout.admin';
import ProtectedRoute from 'components/share/protected-route.ts';
import DashboardPage from './pages/admin/dashboard';
import PermissionPage from './pages/admin/permission';
import ResumePage from './pages/admin/resume';
import RolePage from './pages/admin/role';
import UserPage from './pages/admin/user';
import { fetchAccount } from './redux/slice/accountSlide';
import LayoutApp from './components/share/layout.app';
import ViewUpsertJob from './components/admin/job/upsert.job';
import JobTabs from './pages/admin/job/job.tabs';
import ViewUpsertJobWait from './components/admin/job/upseart.jobwait';
import CandidateTabs from './pages/admin/candidate/candidate.tabs';
import ReviewPage from './pages/admin/review';
import CompanyTabs from './pages/admin/company/company.tabs';
import ViewUpsertCompany from './components/admin/company/upseart.company';
import ViewUpsertCompanyWait from './components/admin/company/upseart.companywait';

export default function App() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(state => state.account.isLoading);


  useEffect(() => {
    if (
      window.location.pathname === '/login'
      || window.location.pathname === '/register'
    )
      return;
    dispatch(fetchAccount())
  }, [])

  const router = createBrowserRouter([

    {
      path: "/admin",
      element: (<LayoutApp><LayoutAdmin /> </LayoutApp>),
      errorElement: <NotFound />,
      children: [
        {
          index: true, element:
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
        },

        {
          path: "company",
          children: [
            {
              index: true,
              element: <ProtectedRoute>
                <CompanyTabs />
              </ProtectedRoute>
            },
            {
              path: "upsert", element:
                <ProtectedRoute><ViewUpsertCompany /></ProtectedRoute>
            },
            {
              path: "upsert-wait", element:
                <ProtectedRoute><ViewUpsertCompanyWait /></ProtectedRoute>
            }
          ]
        },

        {
          path: "user",
          element:
            <ProtectedRoute>
              <UserPage />
            </ProtectedRoute>
        },

        {
          path: "job",
          children: [
            {
              index: true,
              element: <ProtectedRoute><JobTabs /></ProtectedRoute>
            },
            {
              path: "upsert", element:
                <ProtectedRoute><ViewUpsertJob /></ProtectedRoute>
            },
            {
              path: "upsert-wait", element:
                <ProtectedRoute><ViewUpsertJobWait /></ProtectedRoute>
            }
          ]
        },
        {
          path: "candidate",
          children: [
            {
              index: true,
              element: <ProtectedRoute><CandidateTabs /></ProtectedRoute>
            }
          ]
        },
        {
          path: "resume",
          element:
            <ProtectedRoute>
              <ResumePage />
            </ProtectedRoute>
        },
        {
          path: "review-company",
          element:
            <ProtectedRoute>
              <ReviewPage />
            </ProtectedRoute>
        },
        {
          path: "permission",
          element:
            <ProtectedRoute>
              <PermissionPage />
            </ProtectedRoute>
        },
        {
          path: "role",
          element:
            <ProtectedRoute>
              <RolePage />
            </ProtectedRoute>
        }
      ],
    },


    {
      path: "/login",
      element: <LoginPage />,
    },

    // {
    //   path: "/register",
    //   element: <RegisterPage />,
    // },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}