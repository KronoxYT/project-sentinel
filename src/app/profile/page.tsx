'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
    const defaultAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');
    const [avatarUrl, setAvatarUrl] = React.useState(defaultAvatar?.imageUrl.replace('/40/40', '/80/80') || '');
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
    
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const handleAvatarChangeClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = () => {
        if (previewUrl) {
            setAvatarUrl(previewUrl);
            toast({
                title: 'Profile Updated',
                description: 'Your new profile picture has been saved.',
            });
        }
        setPreviewUrl(null);
        setSelectedFile(null);
    };
    
    const handleCancelChanges = () => {
        setPreviewUrl(null);
        setSelectedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Profile</h3>
                <p className="text-sm text-muted-foreground">
                    This is how others will see you on the site.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Profile Picture</CardTitle>
                    <CardDescription>Update your profile picture.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={previewUrl || avatarUrl} alt="User Avatar" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col gap-2">
                            <Button onClick={handleAvatarChangeClick} disabled={!!previewUrl}>Change</Button>
                             <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/png, image/jpeg, image/gif"
                            />
                            {previewUrl && (
                                <p className="text-xs text-muted-foreground">
                                    New image selected. Save to apply changes.
                                </p>
                            )}
                        </div>
                       
                    </div>
                </CardContent>
                {previewUrl && (
                    <CardFooter className="border-t px-6 py-4 justify-end gap-2">
                        <Button variant="ghost" onClick={handleCancelChanges}>Cancel</Button>
                        <Button onClick={handleSaveChanges}>Save Changes</Button>
                    </CardFooter>
                )}
            </Card>

            <Card>
                <form>
                    <CardHeader>
                        <CardTitle>Display Name</CardTitle>
                        <CardDescription>
                            Please enter your full name, or a display name you are comfortable with.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <Label htmlFor="displayName">Name</Label>
                            <Input id="displayName" defaultValue="Sentinel User" />
                        </div>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button>Save</Button>
                    </CardFooter>
                </form>
            </Card>
            
            <Card>
                <form>
                    <CardHeader>
                        <CardTitle>Bio</CardTitle>
                        <CardDescription>
                            Write a short bio about yourself.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            id="bio"
                            placeholder="Tell us a little bit about yourself"
                            className="min-h-[100px]"
                            defaultValue="I am the master control program for Project Sentinel, ensuring all operations run smoothly and securely."
                        />
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button>Save</Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
