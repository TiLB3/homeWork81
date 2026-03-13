import Container from "@mui/material/Container";
import {useState} from "react";
import NewLinkForm from "../../components/NewLinkForm/NewLinkForm.tsx";
import {axiosApi} from "../../axiosApi.ts";
import type {ILink} from "../../types";
import {URL_DEFAULT} from "../../constants.ts";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const NewLink = () => {
  const [shortUrl, setShortUrl] = useState("");
  const onSendUrl = async (originalUrl: String) => {
    const {data: createdLink} = await axiosApi.post<ILink>("/links", {URL: originalUrl});
    setShortUrl(createdLink.shortUrl);
  }

  return (
    <Container>
      <NewLinkForm onSendUrl={onSendUrl} />
      <Box sx={{display: "flex", flexDirection: "column", alignItems: "center"}}>
        {shortUrl.trim().length > 0 && (
          <>
            <Typography
              variant="h4"
              sx={{textAlign: 'center', mb: 4}}
            >
              Your link now look like this:
            </Typography>
            <a href={URL_DEFAULT + "/links/" + shortUrl}>{URL_DEFAULT + "/" + shortUrl}</a>
          </>
        )}
      </Box>
    </Container>
  );
};

export default NewLink;