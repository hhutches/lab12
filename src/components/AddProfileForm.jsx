import { useMemo, useReducer, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const initialState = {
  values: {
    name: "",
    email: "",
    title: "",
    bio: "",
    imageFile: null,
  },
  touched: {
    name: false,
    email: false,
    title: false,
    bio: false,
    imageFile: false,
  },
  submitted: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_FIELD": {
      return {
        ...state,
        submitted: false,
        values: { ...state.values, [action.field]: action.value },
      };
    }
    case "TOUCH_FIELD": {
      return {
        ...state,
        touched: { ...state.touched, [action.field]: true },
      };
    }
    case "TOUCH_ALL": {
      return {
        ...state,
        touched: Object.fromEntries(Object.keys(state.touched).map((k) => [k, true])),
      };
    }
    case "SUBMIT_SUCCESS": {
      return {
        ...initialState,
        submitted: true,
      };
    }
    case "SUBMIT_FAIL": {
      return {
        ...state,
        submitted: false,
      };
    }
    default:
      return state;
  }
}

function validate(v) {
  const errors = {};

  if (!v.name.trim()) errors.name = "Name is required.";
  else if (v.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";

  if (!v.email.trim()) errors.email = "Email is required.";
  else {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim());
    if (!emailOk) errors.email = "Please enter a valid email (example@domain.com).";
  }

  if (!v.title.trim()) errors.title = "Title is required.";
  else if (v.title.trim().length < 2) errors.title = "Title must be at least 2 characters.";

  if (!v.bio.trim()) errors.bio = "Bio is required.";
  else if (v.bio.trim().length < 10) errors.bio = "Bio must be at least 10 characters.";

  if (!v.imageFile) {
    errors.imageFile = "Please choose an image file.";
  } else {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(v.imageFile.type)) {
      errors.imageFile = "Image must be JPG, PNG, WEBP, or GIF.";
    } else {
      const maxBytes = 2 * 1024 * 1024;
      if (v.imageFile.size > maxBytes) errors.imageFile = "Image must be under 2MB.";
    }
  }

  return errors;
}

export default function AddProfileForm({ onAddCard }) {
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(reducer, initialState);

  // ✅ useRef to access a DOM element (focus)
  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const errors = useMemo(() => validate(state.values), [state.values]);
  const isValid = Object.keys(errors).length === 0;

  const imagePreviewUrl = useMemo(() => {
    if (!state.values.imageFile) return "";
    return URL.createObjectURL(state.values.imageFile);
  }, [state.values.imageFile]);

  function setField(field, value) {
    dispatch({ type: "SET_FIELD", field, value });
  }

  function touch(field) {
    dispatch({ type: "TOUCH_FIELD", field });
  }

  function handleSubmit(e) {
    e.preventDefault();

    dispatch({ type: "TOUCH_ALL" });

    if (!isValid) {
      dispatch({ type: "SUBMIT_FAIL" });

      // focus the first invalid field (simple approach)
      if (errors.name) nameInputRef.current?.focus();
      return;
    }

    const imageUrl = URL.createObjectURL(state.values.imageFile);

    const card = {
      id: crypto.randomUUID(),
      title: state.values.name.trim(),
      description: `${state.values.title.trim()} • ${state.values.email.trim()}\n\n${state.values.bio.trim()}`,
      image: imageUrl,
    };

    onAddCard?.(card);

    dispatch({ type: "SUBMIT_SUCCESS" });

    // focus again for next add + redirect as required
    nameInputRef.current?.focus();
    navigate("/");
  }

  const { values, touched, submitted } = state;

  return (
    <section className="addProfile">
      {submitted && (
        <div className="formMessage formMessage--success" role="status">
          ✅ Profile submitted successfully!
        </div>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="formField">
          Name
          <input
            ref={nameInputRef}
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            onBlur={() => touch("name")}
            aria-invalid={touched.name && !!errors.name}
          />
          {touched.name && errors.name && <p className="error">{errors.name}</p>}
        </label>

        <label className="formField">
          Email
          <input
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            onBlur={() => touch("email")}
            aria-invalid={touched.email && !!errors.email}
          />
          {touched.email && errors.email && <p className="error">{errors.email}</p>}
        </label>

        <label className="formField">
          Title
          <input
            value={values.title}
            onChange={(e) => setField("title", e.target.value)}
            onBlur={() => touch("title")}
            aria-invalid={touched.title && !!errors.title}
          />
          {touched.title && errors.title && <p className="error">{errors.title}</p>}
        </label>

        <label className="formField">
          Bio
          <textarea
            value={values.bio}
            onChange={(e) => setField("bio", e.target.value)}
            onBlur={() => touch("bio")}
            aria-invalid={touched.bio && !!errors.bio}
            rows={4}
          />
          {touched.bio && errors.bio && <p className="error">{errors.bio}</p>}
        </label>

        <label className="formField">
          Image
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setField("imageFile", e.target.files?.[0] ?? null)}
            onBlur={() => touch("imageFile")}
            aria-invalid={touched.imageFile && !!errors.imageFile}
          />
          {touched.imageFile && errors.imageFile && <p className="error">{errors.imageFile}</p>}

          {values.imageFile && !errors.imageFile && (
            <div className="preview">
              <p className="previewLabel">Preview:</p>
              <img className="previewImg" src={imagePreviewUrl} alt="Selected preview" />
            </div>
          )}
        </label>

        <button type="submit">Submit Profile</button>
      </form>
    </section>
  );
}