type Props = {
  handleCloseBanner: () => void;
};

const CloseButton = (props: Props) => {
  const { handleCloseBanner } = props;
  return (
    <button
      class="h-6 text-primary-dark"
      onClick={handleCloseBanner}
      data-close-button
    >
      <svg
        id="menu-icon"
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M6 18L18 6M6 6l12 12"
        ></path>
      </svg>
    </button>
  );
};

export default CloseButton;
