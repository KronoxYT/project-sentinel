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
import type { getDictionary } from '@/lib/get-dictionary';

export function ProfileClient({ dictionary }: { dictionary: Awaited<ReturnType<typeof getDictionary>> }) {
    const defaultAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');
    const [avatarUrl, setAvatarUrl] = React.useState(defaultAvatar?.imageUrl.replace('/40/40', '/80/80') || '');
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
    
    const t = dictionary.profilePage;
    const common = dictionary.common;
    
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
                title: t.picture.toastTitle,
                description: t.picture.toastDescription,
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
                <h3 className="text-lg font-medium">{t.title}</h3>
                <p className="text-sm text-muted-foreground">
                    {t.description}
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{t.picture.title}</CardTitle>
                    <CardDescription>{t.picture.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={previewUrl || avatarUrl} alt="User Avatar" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col gap-2">
                            <Button onClick={handleAvatarChangeClick} disabled={!!previewUrl}>{t.picture.change}</Button>
                             <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/png, image/jpeg, image/gif"
                            />
                            {previewUrl && (
                                <p className="text-xs text-muted-foreground">
                                    {t.picture.newImageSelected}
                                </p>
                            )}
                        </div>
                       
                    </div>
                </CardContent>
                {previewUrl && (
                    <CardFooter className="border-t px-6 py-4 justify-end gap-2">
                        <Button variant="ghost" onClick={handleCancelChanges}>{common.cancel}</Button>
                        <Button onClick={handleSaveChanges}>{common.save}</Button>
                    </CardFooter>
                )}
            </Card>

            <Card>
                <form>
                    <CardHeader>
                        <CardTitle>{t.displayName.title}</CardTitle>
                        <CardDescription>
                           {t.displayName.description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <Label htmlFor="displayName">{t.displayName.label}</Label>
                            <Input id="displayName" defaultValue={t.displayName.default} />
                        </div>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button>{common.save}</Button>
                    </CardFooter>
                </form>
            </Card>
            
            <Card>
                <form>
                    <CardHeader>
                        <CardTitle>{t.bio.title}</CardTitle>
                        <CardDescription>
                            {t.bio.description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            id="bio"
                            placeholder={t.bio.placeholder}
                            className="min-h-[100px]"
                            defaultValue={t.bio.default}
                        />
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button>{common.save}</Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
