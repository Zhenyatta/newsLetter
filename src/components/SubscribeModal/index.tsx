import { useEffect, useRef } from "react";
import gsap from "gsap";
import NewsletterForm from "../NewsLetterForm";
import haykuhiImg from "/haykuhi.jpg";

import "./style.css";
import { Button, Typography } from "@mui/material";

const PARTICLE_COUNT = 99;

interface ISubscribeModalProps {
  setModalOpen: (val: boolean) => void;
}

const SubscribeModal: React.FC<ISubscribeModalProps> = ({ setModalOpen }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<any[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cw = (canvas.width = window.innerWidth);
    let ch = (canvas.height = window.innerHeight);
    let radius = Math.max(cw, ch);

    // Initialize particles
    const particles = Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
      const img = new Image();
      img.src = `https://assets.codepen.io/16327/flair-${2 + (i % 21)}.png`;

      return {
        x: 0,
        y: 0,
        scale: 0,
        rotate: 0,
        img,
      };
    });

    particlesRef.current = particles;

    function draw() {
      particles.sort((a, b) => a.scale - b.scale);

      ctx?.clearRect(0, 0, cw, ch);

      particles.forEach((p) => {
        ctx?.translate(cw / 2, ch / 2);
        ctx?.rotate(p.rotate);

        ctx?.drawImage(
          p.img,
          p.x,
          p.y,
          p.img.width * p.scale,
          p.img.height * p.scale,
        );

        ctx?.resetTransform();
      });
    }

    const tl = gsap.timeline({ onUpdate: draw });

    tl.fromTo(
      particles,
      {
        x: (i: number) => {
          const angle = (i / particles.length) * Math.PI * 2 - Math.PI / 2;
          return Math.cos(angle * 10) * radius;
        },
        y: (i: number) => {
          const angle = (i / particles.length) * Math.PI * 2 - Math.PI / 2;
          return Math.sin(angle * 10) * radius;
        },
        scale: 1.1,
        rotate: 0,
      },
      {
        duration: 5,
        ease: "sine",
        x: 0,
        y: 0,
        scale: 0,
        rotate: -3,
        stagger: { each: -0.05, repeat: -1 },
      },
      0,
    ).seek(99);

    tlRef.current = tl;

    // Resize handler
    const handleResize = () => {
      cw = canvas.width = window.innerWidth;
      ch = canvas.height = window.innerHeight;
      radius = Math.max(cw, ch);
      tl.invalidate();
    };

    // Click toggle
    const handlePointerUp = () => {
      gsap.to(tl, {
        timeScale: tl.isActive() ? 0 : 1,
      });
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointerup", handlePointerUp);
      tl.kill();
    };
  }, []);

  return (
    <>
      <div className="subscribe-container">
        <div className="img-container">
          <img src={haykuhiImg} className="haykuhi-img" />
        </div>

        <Typography variant="h4">Haykuhi Grigoryan Newsletter</Typography>
        <Typography variant="body2">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus
          architecto quod dolores, minus eius, magni aspernatur atque quam nihil
          soluta quaerat provident doloremque non voluptates nulla nostrum iste
          ab doloribus!
        </Typography>
        <NewsletterForm />
        <Button
          variant="text"
          onClick={() => {
            setModalOpen(false);
          }}
          sx={{ color: "#ff5308" }}
        >
          Maybe later...
        </Button>
      </div>
      <canvas ref={canvasRef} className="canvasBg" />
    </>
  );
};

export default SubscribeModal;
