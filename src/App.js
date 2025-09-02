import "./styles.css";
import { useState } from "react";
import Profile from "./components/Profile";
import Interests from "./components/Interests";
import Settings from "./components/Settings";

export default function App() {
  const [activeindex, setActiveIndex] = useState(0);
  const [repo, setRepo] = useState({
    name: "",
    age: "",
    email: "",
    interests: ["music"],
    setting: "light",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const config = [
    {
      name: "profile",
      component: Profile,
      validation: () => {
        const err = {};
        if (!repo.name.trim()) {
          err.name = "Enter valid name";
        }
        if (repo.age < 18 || repo.age > 100) {
          err.age = "Enter valid age";
        }
        if (!repo.email.trim()) {
          err.email = "Enter valid email";
        }
        setErrors(err);
        return Boolean(err.name || err.age || err.email);
      },
    },
    {
      name: "interests",
      component: Interests,
      validation: () => {
        const err = {};
        if (!repo.interests.length) {
          err.interests = "Select atleast one checkbox";
        }
        setErrors(err);
        return Boolean(err.interests);
      },
    },
    { name: "settings", component: Settings },
  ];

  const handleIndex = (i) => {
    setActiveIndex(i);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    let timeout = setTimeout(() => {
      setSubmitted(false);
      setErrors({});
      setActiveIndex(0);
      setRepo({
        name: "",
        age: "",
        email: "",
        interests: ["music"],
        setting: "light",
      });
      clearTimeout(timeout);
    }, 5000);
  };

  const ActiveTabComponent = config[activeindex].component;
  return (
    <div className="main-container">
      {submitted ? (
        <div>
          <h1 style={{ textAlign: "center" }}>Form submitted successfully</h1>
          {[...Object.values(repo)].map((i, index) => (
            <div key={index}>{i}</div>
          ))}
        </div>
      ) : (
        <>
          <div className="tabs-container">
            {config.map((item, i) => (
              <div
                className={`tabs ${i === activeindex && "highlight"}`}
                onClick={() => {
                  handleIndex(i);
                }}
                key={i}
              >
                {item.name}
              </div>
            ))}
          </div>
          <div className="content">
            <ActiveTabComponent repo={repo} setRepo={setRepo} errors={errors} />
          </div>
          <button
            className={`${activeindex === 0 && "invisible"}`}
            onClick={(e) => {
              if (activeindex > 0) {
                setActiveIndex((prev) => prev - 1);
              }
            }}
          >
            Previous
          </button>
          <button
            className={`${activeindex === config.length - 1 && "invisible"}`}
            onClick={(e) => {
              console.log(config[activeindex].validation());
              if (
                activeindex < config.length - 1 &&
                !config[activeindex].validation()
              ) {
                setActiveIndex((prev) => prev + 1);
              }
            }}
          >
            Next
          </button>
          <button
            style={{
              float: "right",
              opacity: activeindex === config.length - 1 ? 100 : 0,
            }}
            onClick={handleSubmit}
          >
            Submit
          </button>
        </>
      )}
    </div>
  );
}
