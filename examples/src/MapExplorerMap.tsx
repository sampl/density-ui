import { MapLocationDot } from "density-ui/react";
import { useId } from "react";

const land =
  "M192 -20H1020V780H160L168 731Q157 705 175 681L199 659 206 624 227 606 230 579 207 555Q185 543 188 520L207 478 211 450 229 433 224 405 244 373Q264 343 260 322L246 299 242 272 215 249 219 222 193 204 181 176 166 168 165 135 148 117 154 86 173 58 166 31Z";

const localStreets =
  "M175 86 268 74 337 64 410 58 495 62 561 79 612 106 666 145 " +
  "M169 136 273 127 345 113 426 104 479 112 541 136 594 164 " +
  "M192 185 295 177 356 159 423 151 479 164 531 190 " +
  "M275 28 272 105 285 145 306 190 319 236 314 281 " +
  "M342 0 337 64 345 113 356 159 370 189 376 231 372 268 " +
  "M422 0 410 58 426 104 423 151 438 198 441 260 " +
  "M495 0V62L479 112V164L503 211 504 258 " +
  "M572 0 561 79 541 136 531 190 563 258 " +
  "M654 0 631 69 612 106 594 164 600 218 618 258 " +
  "M724 0 701 61 679 103 666 145 684 192 704 220 " +
  "M767 0 756 73 738 122 746 186 754 215 " +
  "M800 79 844 60 895 52 951 62 1020 81 " +
  "M759 118 811 127 863 103 931 110 1020 134 " +
  "M824 0 823 53 811 127 829 180 858 213 " +
  "M915 0 895 52 863 103 868 156 891 205 " +
  "M980 0 951 62 931 110 940 177 954 224 " +
  "M247 305 312 294 369 289 444 299 515 309 597 305 675 306 755 291 831 275 909 274 1020 296 " +
  "M266 360 315 351 370 347 446 356 515 360 " +
  "M315 351 308 395 307 435 316 467 " +
  "M370 347 362 391 363 433 370 468 " +
  "M446 356 441 405 448 468 439 516 426 567 " +
  "M515 411 595 411 674 408 757 401 826 394 908 399 1020 413 " +
  "M597 258 597 305 595 411 608 468 616 537 " +
  "M756 257 755 291 753 350 757 401 772 466 789 524 " +
  "M832 220 831 275 826 335 826 394 841 454 863 502 " +
  "M909 216V274L903 335 908 399 920 444 950 488 " +
  "M215 509 276 516 347 516 439 516 515 525 616 537 697 529 " +
  "M233 558 287 559 347 560 426 567 508 578 612 595 702 580 " +
  "M213 613 270 613 330 611 401 617 480 633 574 654 655 641 728 623 " +
  "M197 671 263 677 323 670 387 674 458 694 552 716 640 700 726 675 " +
  "M170 722 250 728 315 725 381 728 457 746 539 765 629 752 733 726 " +
  "M276 468V516L287 559 270 613 263 677 250 728 247 780 " +
  "M347 516V560L330 611 323 670 315 725 309 780 " +
  "M426 567 401 617 387 674 381 728 380 780 " +
  "M515 468V525L508 578 480 633 458 694 457 746 459 780 " +
  "M616 537 612 595 574 654 552 716 539 765V780 " +
  "M702 580 655 641 640 700 629 752 622 780 " +
  "M735 558 788 563 865 549 934 529 1020 515 " +
  "M746 611 801 614 878 600 957 583 1020 584 " +
  "M748 664 815 668 890 655 967 639 1020 641 " +
  "M748 717 824 721 902 707 980 698 1020 706 " +
  "M789 524 788 563 801 614 815 668 824 721 824 780 " +
  "M863 502 865 549 878 600 890 655 902 707 910 780 " +
  "M950 488 934 529 957 583 967 639 980 698 989 780";

const mainStreets =
  "M204 234 269 222 329 220 376 231 441 260 515 258H675L756 257 811 234 858 213 908 215 1020 238 " +
  "M246 416 307 435 347 468H515L608 468 699 479 772 466 841 454 920 444 1020 459 " +
  "M675 258V360L674 408 685 455 699 479 697 529 702 580 728 623 746 665 748 717 760 780 " +
  "M347 540V468M515 468V360L504 258 " +
  "M515 360H675L753 350 826 335 903 335 1020 347";

const harborRoad =
  "M193 -18 189 42 179 87 182 132 200 169 213 195 226 228 242 251 259 275 278 321 276 352 256 387 244 420 241 453 222 487 215 516 233 547 252 567 244 601 228 634 211 669 195 700 195 733 189 780";

const highway =
  "M626 780C666 709 708 668 735 558 753 493 784 470 809 410S842 273 858 226 928 120 1020 103";

const route =
  "M347 540V479Q347 468 358 468H503Q515 468 515 456V371Q515 360 526 360H664Q675 360 675 349V264";

// Start at each pier's outer tip and extend inland so the shoreline covers its inner end.
const piers = [
  { x: 154, y: 227, length: 90, width: 16, angle: 12 },
  { x: 140, y: 270, length: 124, width: 17, angle: 7 },
  { x: 188, y: 347, length: 92, width: 16, angle: -2 },
  { x: 144, y: 445, length: 96, width: 16, angle: 14 },
  { x: 130, y: 513, length: 88, width: 15, angle: 16 },
];

const buildingFootprints = `
  M280 86 307 80 307 101 282 106Z M316 79 327 77 331 98 317 101Z M298 139 318 134 327 151 306 157Z M326 131 337 128 343 146 332 150Z
  M366 119 383 116 384 138 370 141Z M388 116 408 112 410 130 391 134Z M381 163 400 159 407 174 387 180Z M404 160 419 157 425 178 412 179Z
  M395 198 422 192 430 215 403 218Z M452 171 474 175 471 195 454 191Z M463 202 490 207 496 229 470 224Z M508 151 526 149 528 166 511 169Z
  M547 165 565 174 560 191 542 182Z M571 182 583 190 586 208 568 199Z M616 180 638 173 642 190 620 198Z M636 205 657 198 668 217 645 227Z
  M678 215 698 206 715 224 692 230Z M769 161 789 153 802 171 779 183Z M785 187 805 179 815 194 794 207Z M878 171 900 166 902 187 883 195Z
  M907 165 927 168 934 193 913 188Z M291 313 311 308 314 329 294 333Z M326 306 348 302 349 325 326 331Z M377 299 401 301 400 321 376 317Z
  M406 303 425 306 425 325 405 322Z M461 316 479 317 478 335 458 333Z M485 320 506 323 506 341 486 341Z M545 269H567V286H545Z
  M572 269H586V294H572Z M609 269H633V285H609Z M638 269H664V293H638Z M686 270 713 269 711 290 686 292Z
  M716 270 742 268 740 282 720 286Z M547 318 568 317 567 339 546 340Z M574 319 588 318 587 348 573 349Z M611 320 631 319 630 340 611 342Z
  M637 319 659 318 658 345 637 344Z M691 317 711 313 712 334 691 338Z M717 313 740 309 740 325 721 331Z M390 374 421 378 419 402 389 398Z
  M379 406 398 408 396 431 381 429Z M403 412 428 414 428 438 405 433Z M455 374 477 375 474 396 451 394Z M480 376 503 378 502 400 479 398Z
  M456 419 478 420 478 444 457 441Z M483 421 505 423 503 448 485 443Z M531 422H552V451H531Z M558 422H581L585 449H558Z
  M612 420H638V452H619Z M644 420H662L669 458 646 455Z M700 422 724 417 728 440 705 445Z M856 350 880 347 880 368 856 372Z
  M886 350 896 348 896 378 882 378Z M920 352 948 353 945 377 920 376Z M953 355 972 358 971 382 953 379Z M291 480H309V500H291Z
  M315 480H336V502H315Z M360 483H387V503H360Z M393 483H422L419 502H393Z M449 482H468V500H446Z
  M475 483H501V506L476 502Z M528 488H554V509L528 506Z M560 489H583L586 513 561 510Z M294 528H317V544H299Z
  M322 528H337V548H322Z M365 529 391 530 388 549 365 547Z M397 531 422 532 415 550 393 549Z M450 532 470 534 468 551 446 548Z
  M476 536 499 537 496 561 472 556Z M526 540 552 544 548 568 524 565Z M556 544 582 547 580 572 554 568Z M260 582H278L271 600H256Z
  M293 573H316L310 594H287Z M343 575 363 575 355 601 337 600Z M369 577 398 580 392 601 362 599Z M422 583 444 585 434 611 409 607Z
  M448 589 479 595 468 617 443 614Z M490 600 516 606 503 627 480 624Z M524 607 548 611 535 635 510 628Z M555 612 580 617 563 642 542 638Z
  M275 632H300L296 655 269 658Z M308 631H323L316 654 303 654Z M337 629 357 632 351 658 331 657Z M364 634 382 638 374 659 355 658Z
  M408 636 434 642 425 662 401 657Z M440 644 466 651 454 674 430 666Z M478 657 501 663 493 685 467 679Z M507 667 537 674 525 697 499 688Z
  M208 690 231 688 225 711 204 714Z M268 692 295 687 290 708 263 713Z M334 687 361 689 359 714 332 711Z M403 694 432 701 428 724 398 718Z
  M467 709 494 715 486 735 464 730Z
`;

const placeMarkers = [
  { x: 390, y: 316, label: "Harbor coffee" },
  { x: 747, y: 421, label: "The glasshouse" },
  { x: 159, y: 268, label: "North pier" },
];

export function MapExplorerMap() {
  const landClip = useId();
  const accuracyRadius = 48;

  return (
    <svg
      className="map-example-scene"
      viewBox="0 0 1000 760"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustrative waterfront street map"
    >
      <defs>
        <clipPath id={landClip}>
          <path d={land} />
        </clipPath>
      </defs>
      <g className="map-example-base-art">
        <rect width="1000" height="760" className="map-example-water" />
        <path
          className="map-example-water-lines"
          d="M123 -20 114 44 103 93 116 150 142 211 157 246 175 286Q204 332 178 371L156 414 143 472 117 510 109 548 142 590 129 635 99 677 85 727 93 780M91 -20 84 44 73 98 89 157 113 218 128 258 148 300Q170 333 151 360L126 407 116 460 88 504 79 552 110 593 101 623 72 668 53 728 64 780"
        />
        <g className="map-example-piers">
          {piers.map(({ x, y, length, width, angle }) => (
            <rect
              key={y}
              x={x}
              y={y - width / 2}
              width={length}
              height={width}
              transform={`rotate(${angle} ${x} ${y})`}
            />
          ))}
        </g>
        <path d={land} className="map-example-land" />
        <g clipPath={`url(#${landClip})`}>
          <path
            className="map-example-parks"
            d="M190 115 269 110 273 137 287 171 206 178ZM291 353 313 350 305 393 307 423 257 408 268 388ZM704 482 764 471 747 502 731 545 705 529ZM748 672 808 675 816 713 753 711ZM844 414 896 407 910 434 851 448ZM761 69 798 61 810 89 803 114 757 111Z"
          />
          <path
            className="map-example-park-paths"
            d="M204 122 230 132 255 130 270 154M206 146 238 150 257 166M268 393 292 383 302 370M712 514 724 500 742 493M765 687 793 696 804 710M856 430 875 421 900 428"
          />
          <path className="map-example-buildings" d={buildingFootprints} />
          <g className="map-example-roads">
            <path className="map-example-local-road-edge" d={localStreets} />
            <path className="map-example-local-road" d={localStreets} />
            <path
              className="map-example-main-road-edge"
              d={`${mainStreets} ${harborRoad}`}
            />
            <path
              className="map-example-main-road"
              d={`${mainStreets} ${harborRoad}`}
            />
            <path className="map-example-highway-edge" d={highway} />
            <path className="map-example-highway" d={highway} />
            <path className="map-example-highway-median" d={highway} />
          </g>
        </g>
        <g className="map-example-labels">
          <text
            x="119"
            y="401"
            textAnchor="middle"
            transform="rotate(-78 119 401)"
            className="map-example-district-label"
          >
            Harbor bay
          </text>
          <text
            x="476"
            y="88"
            textAnchor="middle"
            className="map-example-district-label"
          >
            North quarter
          </text>
          <text
            x="882"
            y="573"
            textAnchor="middle"
            className="map-example-district-label"
          >
            Garden district
          </text>
          <text x="221" y="147" textAnchor="middle">
            Harbor park
          </text>
          <text x="729" y="521" textAnchor="middle">
            Garden square
          </text>
          <text x="390" y="229" transform="rotate(15 390 229)">
            Market street
          </text>
          <text x="275" y="451" transform="rotate(19 275 451)">
            Dock street
          </text>
          <text x="605" y="467" transform="rotate(7 605 467)">
            Garden avenue
          </text>
          <text x="305" y="599" textAnchor="middle">
            Old port
          </text>
        </g>
      </g>
      <path
        className="map-example-route"
        d={route}
        aria-label="Selected route"
      />
      <circle className="map-example-route-end" cx="675" cy="258" r="7" />
      <g className="map-example-places">
        {placeMarkers.map(({ x, y, label }) => (
          <g key={label}>
            <circle cx={x} cy={y} r="3.5" />
            <text x={x + 8} y={y + 4}>
              {label}
            </text>
          </g>
        ))}
      </g>
      <foreignObject
        x={347 - accuracyRadius}
        y={540 - accuracyRadius}
        width={accuracyRadius * 2}
        height={accuracyRadius * 2}
        overflow="visible"
      >
        <MapLocationDot
          className="map-example-location"
          size="xl"
          accuracyRadius={accuracyRadius}
          pulsing
        />
      </foreignObject>
    </svg>
  );
}
