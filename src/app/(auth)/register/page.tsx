'use client';

import Link from 'next/link';
import { useActionState, useRef, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { register, type AuthState } from '@/lib/actions';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function RegisterPage() {
  const [state, action] = useActionState<AuthState | undefined, FormData>(
    register,
    undefined
  );
  
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const usernameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);
  const passwordConfirmationInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!state?.errors) {
        // On success or initial state, do nothing or reset form
        formRef.current?.reset();
        return;
    }

    if (state.errors.name && nameInputRef.current) {
        nameInputRef.current.value = '';
    }
    if (state.errors.username && usernameInputRef.current) {
        usernameInputRef.current.value = '';
    }
    if (state.errors.email && emailInputRef.current) {
        emailInputRef.current.value = '';
    }
    if (state.errors.password && passwordInputRef.current) {
        passwordInputRef.current.value = '';
    }
    if (state.errors.passwordConfirmation && passwordConfirmationInputRef.current) {
        passwordConfirmationInputRef.current.value = '';
    }
  }, [state]);


  return (
    <Card>
      <form ref={formRef} action={action}>
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>
            Enter your information to create a new account
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {state?.message && !state.errors &&(
             <Alert variant="destructive">
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input ref={nameInputRef} id="name" name="name" placeholder="John Doe" required defaultValue={state?.fields?.name} />
             {state?.errors?.name && (
              <p className="text-sm text-destructive">{state.errors.name[0]}</p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="username">Username</Label>
            <Input ref={usernameInputRef} id="username" name="username" placeholder="johndoe" required defaultValue={state?.fields?.username} />
             {state?.errors?.username && (
              <p className="text-sm text-destructive">{state.errors.username[0]}</p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              ref={emailInputRef}
              id="email"
              type="email"
              name="email"
              placeholder="m@example.com"
              required
              defaultValue={state?.fields?.email}
            />
            {state?.errors?.email && (
              <p className="text-sm text-destructive">{state.errors.email[0]}</p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input ref={passwordInputRef} id="password" type="password" name="password" required />
            {state?.errors?.password && (
              <p className="text-sm text-destructive">{state.errors.password[0]}</p>
            )}
          </div>
           <div className="grid gap-2">
            <Label htmlFor="passwordConfirmation">Confirm Password</Label>
            <Input ref={passwordConfirmationInputRef} id="passwordConfirmation" type="password" name="passwordConfirmation" required />
            {state?.errors?.passwordConfirmation && (
              <p className="text-sm text-destructive">{state.errors.passwordConfirmation[0]}</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <RegisterButton />
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="underline hover:text-primary">
              Login
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}

function RegisterButton() {
  const { pending } = useFormStatus();
  return (
    <Button className="w-full" type="submit" disabled={pending}>
      {pending ? 'Creating Account...' : 'Create Account'}
    </Button>
  );
}
