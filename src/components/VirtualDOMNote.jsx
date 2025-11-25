import React from "react";

const VirtualDOMNote = () => {
  return (
    <div
  className="p-3 rounded"
  style={{
    backgroundColor: "#677D6A",
    color: "white"
  }}
>
  <h6 className="mb-2">About Virtual DOM</h6>
  <p className="mb-0">
    The Virtual DOM is a lightweight in-memory representation of the real DOM.
    React updates the Virtual DOM first, figures out the minimal changes required,
    and then applies those changes to the real DOM — making updates efficient and fast.
  </p>
</div>

  );
};

export default VirtualDOMNote;
