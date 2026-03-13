import Container from "@mui/material/Container";
import {useState} from "react";
import NewLinkForm from "../../components/NewLinkForm/NewLinkForm.tsx";

const NewLink = () => {
  const [shortUrl, setShortUrl] = useState("");
  const onSendUrl = async (originalUrl: String) => {

  }

  return (
    <Container>
      <NewLinkForm onSendUrl={onSendUrl} />
    </Container>
  );
};

export default NewLink;