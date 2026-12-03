"use client";
import Image from "next/image";
import logo from "@/Assets/logo.png";
import { IoIosArrowBack, IoIosCheckmark } from "react-icons/io";
import Home_selection1 from "@/Assets/Registration-selection.png";
import Home_selection2 from "@/Assets/Home-selection 2.png";
import Home_selection4 from "@/Assets/Home-selection 4.png";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { FloppyDisk } from "@gravity-ui/icons";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { FaGoogle } from "react-icons/fa6";
const SigninPage = () => {
  const route = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const { data, error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/",
    });
  };

  const handleGoogleSignIn = async () => {
    await authClient.signIn.social({
      provider: "google",
    });
  };
  return (
    <div className="bg-[#F6EEE1] flex gap-40">
      <div className="bg-[#a24a2a] w-[1194px] p-9 space-y-20 ">
        <div className="flex items-center gap-3 text-white ">
          <Image src={logo} alt="logo" width={38} height={38}></Image>
          <h1 className="font-heading text-2xl font-semibold">Terra Atelier</h1>
        </div>
        <div className="text-white space-y-8">
          <h1 className="font-heading text-4xl font-semibold">
            Your next room <br /> starts with a tile.
          </h1>
          <p>Log in to save favourites, track orders and book free samples.</p>
        </div>
        <div className="flex gap-4 items-end">
          <Image
            className="w-[120px]  rounded-t-full"
            src={Home_selection2}
            alt="banner image"
            width={140}
            height={500}
          ></Image>
          <Image
            className="w-[120px]  rounded-t-full"
            src={Home_selection1}
            alt="banner image"
            width={440}
            height={500}
          ></Image>
          <Image
            className="w-[120px] rounded-t-full"
            src={Home_selection4}
            alt="banner image"
            width={440}
            height={500}
          ></Image>
        </div>
      </div>
      <div className="p-8 w-full text-[#3A2A20] ">
        <div className="flex justify-end">
          <Link className="flex items-center gap-2 text-sm" href={"shopall"}>
            <IoIosArrowBack />
            <span>Back to shop</span>
          </Link>
        </div>
        <Form className="w-full max-w-96" onSubmit={onSubmit}>
          <Fieldset>
            <Fieldset.Legend className="font-heading text-4xl mb-3">
              Welcome back
            </Fieldset.Legend>
            <Description>Log in to your Terra Atelier account.</Description>
            <FieldGroup>
              <TextField isRequired name="email" type="email">
                <Label>Email address</Label>
                <Input placeholder="john@example.com" />
                <FieldError />
              </TextField>

              <TextField
                isRequired
                minLength={8}
                name="password"
                type="password"
                validate={(value) => {
                  if (value.length < 8) {
                    return "Password must be at least 8 characters";
                  }
                  if (!/[A-Z]/.test(value)) {
                    return "Password must contain at least one uppercase letter";
                  }
                  if (!/[0-9]/.test(value)) {
                    return "Password must contain at least one number";
                  }
                  return null;
                }}
              >
                <Label>Password</Label>
                <Input placeholder="Enter your password" />
                <FieldError />
              </TextField>

              <div className="flex justify-end">
                <p className="text-[#B5532F] text-sm">Forgot password?</p>
              </div>
            </FieldGroup>
            <Fieldset.Actions>
              <div className="flex justify-between w-full flex-col ">
                <Button
                  className={"w-full bg-[#B5532F] hover:bg-[#994628]"}
                  type="submit"
                >
                  Log in
                </Button>
                <div className="text-center">
                  <p>or</p>
                </div>
                <Button
                  className={"w-full bg-[#B5532F] hover:bg-[#994628]"}
                  type="submit"
                  onClick={handleGoogleSignIn}
                >
                  {" "}
                  <FaGoogle />
                  Log in with Google
                </Button>
              </div>
            </Fieldset.Actions>
          </Fieldset>
          <p className="text-center mt-5 text-sm">
            New to Terra Atelier?{" "}
            <Link
              className="font-bold underline text-[#B5532F]"
              href={"/signup"}
            >
              Create an account
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
};

export default SigninPage;
