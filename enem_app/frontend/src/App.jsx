import { RouterProvider } from "react-router-dom";

import { Routes, Route, useLocation } from "react-router-dom";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Layout />}> */}
      {/* Public Routes */}
      {/* <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} /> */}

      {/* Persistent Authentication Wrapper */}
      {/* <Route element={<PersistLogin />}> */}
      {/* Protected Routes */}
      {/* <Route element={<RequireAuth />}> */}
      {/* <Route path="/ai" element={<AiAssistantPage />} /> */}
      <Route path="/" element={<Dashboard />} />
      {/* <Route path="/flashCardPage" element={<FlashCardPage />} />
            <Route path="/viewFlashPage/:id" element={<ViewFlashCard />} />
            <Route path="/userStatusPage" element={<UserStatusPage />} />
            <Route path="/skillPage/:id" element={<SkillPage />} />
            <Route path="/answer/:levelId" element={<Answers />} />
            <Route path="/skillPage/:id/answer/:levelId" element={<Answers />}/>
            <Route path="/skillPage/:id/feedback/:sessionId" element={<FeedbackPage />}/> */}
      {/* </Route> */}
      {/* </Route> */}
      {/* </Route> */}
    </Routes>
  );
}

export default App;
