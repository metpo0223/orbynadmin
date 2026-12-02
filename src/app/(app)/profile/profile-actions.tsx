"use client";

import { useState } from "react";
import { toast } from "sonner";
import { IconEdit, IconMessage, IconDeviceFloppy } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { currentUser } from "@/data";

export function ProfileActions() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [role, setRole] = useState("제품 및 성장 전략");
  const [bio, setBio] = useState(
    "데이터를 바탕으로 사용하기 좋은 제품을 만드는 제품 책임자입니다."
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    toast.success("프로필을 업데이트했습니다", {
      description: "변경 사항을 저장했습니다.",
    });
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast.success("메시지를 보냈습니다", {
            description: `${currentUser.name}님에게 메시지를 보냈습니다.`,
          })
        }
      >
        <IconMessage className="size-4" /> 메시지 보내기
      </Button>
      <Button onClick={() => setOpen(true)}>
        <IconEdit className="size-4" /> 프로필 편집
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleSave}>
            <DialogHeader>
              <DialogTitle>프로필 편집</DialogTitle>
              <DialogDescription>
                공개 프로필에 표시되는 정보를 수정하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="profile-name">이름</Label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-role">역할</Label>
                <Input
                  id="profile-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-bio">자기소개</Label>
                <Textarea
                  id="profile-bio"
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
              >
                취소
              </Button>
              <Button type="submit">
                <IconDeviceFloppy className="size-4" /> 변경 사항 저장
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
